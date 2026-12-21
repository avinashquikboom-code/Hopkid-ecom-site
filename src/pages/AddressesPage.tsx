import React, { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  RiAddLine,
  RiCloseLine,
  RiDeleteBinLine,
  RiEditLine,
  RiLoader4Line,
  RiMapPinLine,
  RiStarFill,
} from '@remixicon/react';
import { useStore } from '../context/StoreContext';
import {
  createMyAddress,
  deleteMyAddress,
  fetchMyAddresses,
  setDefaultMyAddress,
  updateMyAddress,
} from '../services/storeService';
import type { Address } from '../types/store';

interface AddressFormState {
  name: string;
  phone: string;
  alternatePhone: string;
  pincode: string;
  houseNumber: string;
  streetAddress: string;
  landmark: string;
  city: string;
  state: string;
  addressType: 'Home' | 'Work' | 'Other';
  isDefault: boolean;
}

const EMPTY_FORM: AddressFormState = {
  name: '',
  phone: '',
  alternatePhone: '',
  pincode: '',
  houseNumber: '',
  streetAddress: '',
  landmark: '',
  city: '',
  state: '',
  addressType: 'Home',
  isDefault: false,
};

export const AddressesPage: React.FC = () => {
  const { isAuthenticated, profile } = useStore();
  const [addresses, setAddresses] = useState<Address[]>([]);
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState<{ msg: string; error?: boolean } | null>(null);

  const [drawerOpen, setDrawerOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<AddressFormState>(EMPTY_FORM);
  const [formError, setFormError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [pinLoading, setPinLoading] = useState(false);

  const [deleteTarget, setDeleteTarget] = useState<Address | null>(null);
  const [deleting, setDeleting] = useState(false);

  const notify = (msg: string, error = false) => {
    setToast({ msg, error });
    setTimeout(() => setToast(null), 3200);
  };

  const loadAddresses = useCallback(async () => {
    if (!isAuthenticated) {
      setAddresses([]);
      return;
    }
    setLoading(true);
    try {
      const list = await fetchMyAddresses();
      setAddresses(list);
    } catch (err) {
      notify(err instanceof Error ? err.message : 'Unable to load addresses.', true);
    } finally {
      setLoading(false);
    }
  }, [isAuthenticated]);

  useEffect(() => {
    document.title = 'My Addresses — Hopkid';
    loadAddresses();
  }, [loadAddresses]);

  const handlePincodeChange = async (value: string) => {
    const digits = value.replace(/\D/g, '').slice(0, 6);
    setForm((f) => ({ ...f, pincode: digits }));
    if (digits.length === 6) {
      setPinLoading(true);
      try {
        const res = await fetch(`https://api.postalpincode.in/pincode/${digits}`);
        const data = await res.json();
        const post = data?.[0]?.PostOffice?.[0];
        if (post) {
          setForm((f) => ({
            ...f,
            city: f.city || post.District || post.Block || '',
            state: f.state || post.State || '',
          }));
        }
      } catch {
        // Keep manual entry enabled
      } finally {
        setPinLoading(false);
      }
    }
  };

  const openAddDrawer = () => {
    setEditingId(null);
    setFormError(null);
    setForm({
      ...EMPTY_FORM,
      name: profile.name || '',
      phone: profile.phone || '',
      isDefault: addresses.length === 0,
    });
    setDrawerOpen(true);
  };

  const openEditDrawer = (addr: Address) => {
    setEditingId(addr.id);
    setFormError(null);
    setForm({
      name: addr.name,
      phone: addr.phone,
      alternatePhone: addr.alternatePhone || '',
      pincode: addr.pincode,
      houseNumber: addr.houseNumber || addr.line,
      streetAddress: addr.streetAddress || '',
      landmark: addr.landmark || '',
      city: addr.city,
      state: addr.state || '',
      addressType: addr.addressType || 'Home',
      isDefault: Boolean(addr.isDefault),
    });
    setDrawerOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (saving) return;
    setFormError(null);

    if (!form.name.trim() || form.name.trim().length < 2) {
      setFormError('Please enter a valid full name.');
      return;
    }
    if (form.phone.replace(/\D/g, '').length < 10) {
      setFormError('Please enter a valid 10-digit mobile number.');
      return;
    }
    if (!/^\d{6}$/.test(form.pincode)) {
      setFormError('Please enter a valid 6-digit Indian PIN code.');
      return;
    }
    if (!form.houseNumber.trim()) {
      setFormError('House / Flat / Building is required.');
      return;
    }
    if (!form.city.trim() || !form.state.trim()) {
      setFormError('City and State are required.');
      return;
    }

    setSaving(true);
    try {
      const payload = {
        label: form.addressType,
        addressType: form.addressType,
        name: form.name.trim(),
        phone: form.phone.trim(),
        alternatePhone: form.alternatePhone.trim() || undefined,
        pincode: form.pincode,
        houseNumber: form.houseNumber.trim(),
        streetAddress: form.streetAddress.trim(),
        landmark: form.landmark.trim() || undefined,
        line: [form.houseNumber.trim(), form.streetAddress.trim()].filter(Boolean).join(', '),
        city: form.city.trim(),
        state: form.state.trim(),
        isDefault: form.isDefault,
      };
      if (editingId) {
        await updateMyAddress(editingId, payload);
        notify('Address updated successfully.');
      } else {
        await createMyAddress(payload);
        notify('New address added successfully.');
      }
      setDrawerOpen(false);
      await loadAddresses();
    } catch (err) {
      setFormError(err instanceof Error ? err.message : 'Unable to save address.');
    } finally {
      setSaving(false);
    }
  };

  const handleSetDefault = async (id: string) => {
    try {
      await setDefaultMyAddress(id);
      notify('Default delivery address updated.');
      await loadAddresses();
    } catch (err) {
      notify(err instanceof Error ? err.message : 'Unable to update default address.', true);
    }
  };

  const handleConfirmDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await deleteMyAddress(deleteTarget.id);
      setDeleteTarget(null);
      notify('Address deleted.');
      await loadAddresses();
    } catch (err) {
      notify(err instanceof Error ? err.message : 'Unable to delete address.', true);
    } finally {
      setDeleting(false);
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-14 text-center">
        <RiMapPinLine className="mx-auto h-12 w-12 text-[#3C9F89] mb-3" />
        <h1 className="text-xl font-extrabold text-ink">Sign in to manage your addresses</h1>
        <p className="mt-1 text-sm text-ink-muted">Save delivery addresses for faster checkout.</p>
        <Link to="/login" className="mt-5 inline-flex rounded-xl bg-brand px-6 py-2.5 text-sm font-bold text-white hover:bg-brand-dark">
          Login / Sign Up
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl space-y-5 px-4 py-6 sm:px-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2.5">
            <h1 className="text-2xl font-extrabold text-ink">My Addresses</h1>
            <span className="rounded-full bg-mint px-2.5 py-0.5 text-xs font-bold text-brand">
              {addresses.length} saved
            </span>
          </div>
          <p className="mt-0.5 text-xs text-ink-muted">
            Manage your delivery addresses for faster checkout.
          </p>
        </div>

        <button
          type="button"
          onClick={openAddDrawer}
          className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-brand px-4 py-2.5 text-xs font-bold text-white shadow-sm hover:bg-brand-dark"
        >
          <RiAddLine className="h-4 w-4" />
          Add New Address
        </button>
      </div>

      {toast && (
        <div
          role="status"
          className={`rounded-xl border px-4 py-2.5 text-xs font-bold ${
            toast.error
              ? 'border-rose-200 bg-rose-50 text-rose-700'
              : 'border-mint-strong bg-mint text-brand-dark'
          }`}
        >
          {toast.msg}
        </div>
      )}

      {loading ? (
        <div className="grid gap-4 sm:grid-cols-2">
          {[1, 2].map((n) => (
            <div key={n} className="h-44 animate-pulse rounded-2xl border border-line bg-white p-5" />
          ))}
        </div>
      ) : addresses.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-line bg-white px-6 py-16 text-center">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-mint text-brand">
            <RiMapPinLine className="h-7 w-7" />
          </div>
          <h2 className="text-lg font-extrabold text-ink">No saved addresses yet</h2>
          <p className="mt-1 text-sm text-ink-muted">
            Add your delivery address to make checkout faster.
          </p>
          <button
            type="button"
            onClick={openAddDrawer}
            className="mt-5 inline-flex cursor-pointer items-center gap-2 rounded-xl bg-brand px-5 py-2.5 text-xs font-bold text-white hover:bg-brand-dark"
          >
            <RiAddLine className="h-4 w-4" />
            Add New Address
          </button>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2">
          {addresses.map((addr) => (
            <div
              key={addr.id}
              className={`flex flex-col justify-between rounded-2xl border bg-white p-5 shadow-2xs transition-colors ${
                addr.isDefault ? 'border-brand ring-1 ring-brand/20' : 'border-line'
              }`}
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="rounded-full bg-mint px-2.5 py-0.5 text-[10px] font-extrabold uppercase text-brand-dark">
                      {addr.addressType || addr.label}
                    </span>
                    {addr.isDefault && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-brand px-2.5 py-0.5 text-[10px] font-extrabold text-white">
                        <RiStarFill className="h-2.5 w-2.5" /> DEFAULT
                      </span>
                    )}
                  </div>
                </div>

                <h3 className="text-sm font-extrabold text-ink">{addr.name}</h3>
                <p className="text-xs font-semibold text-ink-muted">
                  {addr.phone}
                  {addr.alternatePhone ? ` · Alt: ${addr.alternatePhone}` : ''}
                </p>
                <p className="text-xs leading-relaxed text-ink">
                  {[addr.houseNumber || addr.line, addr.streetAddress, addr.landmark]
                    .filter(Boolean)
                    .join(', ')}
                </p>
                <p className="text-xs font-semibold text-ink">
                  {[addr.city, addr.state].filter(Boolean).join(', ')} — {addr.pincode}
                </p>
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-line pt-3 text-xs">
                <button
                  type="button"
                  onClick={() => openEditDrawer(addr)}
                  className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-line px-2.5 py-1.5 font-bold text-ink hover:border-brand hover:text-brand"
                >
                  <RiEditLine className="h-3.5 w-3.5" /> Edit
                </button>
                <button
                  type="button"
                  onClick={() => setDeleteTarget(addr)}
                  className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-rose-200 px-2.5 py-1.5 font-bold text-rose-600 hover:bg-rose-50"
                >
                  <RiDeleteBinLine className="h-3.5 w-3.5" /> Delete
                </button>
                {!addr.isDefault && (
                  <button
                    type="button"
                    onClick={() => handleSetDefault(addr.id)}
                    className="ml-auto cursor-pointer font-bold text-brand hover:underline"
                  >
                    Set as Default
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Right-Side Add / Edit Address Drawer */}
      {drawerOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/40">
          <div className="flex h-full w-full max-w-md flex-col bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-line px-5 py-4">
              <h2 className="text-base font-extrabold text-ink">
                {editingId ? 'Edit Address' : 'Add New Address'}
              </h2>
              <button type="button" onClick={() => setDrawerOpen(false)} className="cursor-pointer rounded-lg p-1.5 hover:bg-surface">
                <RiCloseLine className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSave} className="flex-1 overflow-y-auto p-5 space-y-3.5 text-xs">
              {formError && (
                <div role="alert" className="rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 font-semibold text-rose-700">
                  {formError}
                </div>
              )}

              <div>
                <label className="mb-1 block font-bold text-ink">Full Name *</label>
                <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full rounded-xl border border-line px-3 py-2.5 text-sm focus:border-brand focus:outline-none" />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-1 block font-bold text-ink">Mobile Number *</label>
                  <input required value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="w-full rounded-xl border border-line px-3 py-2.5 text-sm focus:border-brand focus:outline-none" />
                </div>
                <div>
                  <label className="mb-1 block font-bold text-ink">Alt Mobile (optional)</label>
                  <input value={form.alternatePhone} onChange={(e) => setForm({ ...form, alternatePhone: e.target.value })} className="w-full rounded-xl border border-line px-3 py-2.5 text-sm focus:border-brand focus:outline-none" />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-1 block font-bold text-ink">
                    PIN Code * {pinLoading && <RiLoader4Line className="inline h-3.5 w-3.5 animate-spin text-brand" />}
                  </label>
                  <input required maxLength={6} value={form.pincode} onChange={(e) => handlePincodeChange(e.target.value)} placeholder="6-digit PIN" className="w-full rounded-xl border border-line px-3 py-2.5 text-sm focus:border-brand focus:outline-none" />
                </div>
                <div>
                  <label className="mb-1 block font-bold text-ink">Address Type</label>
                  <div className="grid grid-cols-3 gap-1">
                    {(['Home', 'Work', 'Other'] as const).map((t) => (
                      <button
                        key={t}
                        type="button"
                        onClick={() => setForm({ ...form, addressType: t })}
                        className={`cursor-pointer rounded-xl border py-2 text-xs font-bold ${
                          form.addressType === t ? 'border-brand bg-brand text-white' : 'border-line bg-white text-ink'
                        }`}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div>
                <label className="mb-1 block font-bold text-ink">House / Flat / Building *</label>
                <input required value={form.houseNumber} onChange={(e) => setForm({ ...form, houseNumber: e.target.value })} className="w-full rounded-xl border border-line px-3 py-2.5 text-sm focus:border-brand focus:outline-none" />
              </div>

              <div>
                <label className="mb-1 block font-bold text-ink">Road / Street / Area</label>
                <input value={form.streetAddress} onChange={(e) => setForm({ ...form, streetAddress: e.target.value })} className="w-full rounded-xl border border-line px-3 py-2.5 text-sm focus:border-brand focus:outline-none" />
              </div>

              <div>
                <label className="mb-1 block font-bold text-ink">Landmark (optional)</label>
                <input value={form.landmark} onChange={(e) => setForm({ ...form, landmark: e.target.value })} className="w-full rounded-xl border border-line px-3 py-2.5 text-sm focus:border-brand focus:outline-none" />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-1 block font-bold text-ink">City *</label>
                  <input required value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} className="w-full rounded-xl border border-line px-3 py-2.5 text-sm focus:border-brand focus:outline-none" />
                </div>
                <div>
                  <label className="mb-1 block font-bold text-ink">State *</label>
                  <input required value={form.state} onChange={(e) => setForm({ ...form, state: e.target.value })} className="w-full rounded-xl border border-line px-3 py-2.5 text-sm focus:border-brand focus:outline-none" />
                </div>
              </div>

              <label className="flex cursor-pointer items-center gap-2 pt-1 font-semibold text-ink">
                <input type="checkbox" checked={form.isDefault} onChange={(e) => setForm({ ...form, isDefault: e.target.checked })} className="h-4 w-4 rounded accent-brand" />
                Set as Default Delivery Address
              </label>

              <div className="flex justify-end gap-2 pt-3">
                <button type="button" onClick={() => setDrawerOpen(false)} className="cursor-pointer rounded-xl border border-line px-4 py-2.5 font-bold text-ink">
                  Cancel
                </button>
                <button type="submit" disabled={saving} className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-brand px-5 py-2.5 font-bold text-white hover:bg-brand-dark disabled:opacity-60">
                  {saving && <RiLoader4Line className="h-3.5 w-3.5 animate-spin" />}
                  {saving ? 'Saving...' : 'Save Address'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deleteTarget && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4">
          <div className="w-full max-w-sm rounded-2xl bg-white p-5 shadow-2xl space-y-3 text-xs">
            <h3 className="text-sm font-extrabold text-rose-700">Delete this address?</h3>
            <p className="text-ink-muted">
              {deleteTarget.name} — {deleteTarget.houseNumber || deleteTarget.line}, {deleteTarget.city} ({deleteTarget.pincode})
            </p>
            <div className="flex justify-end gap-2 pt-1">
              <button type="button" onClick={() => setDeleteTarget(null)} className="cursor-pointer rounded-xl border border-line px-4 py-2 font-bold">
                Cancel
              </button>
              <button type="button" disabled={deleting} onClick={handleConfirmDelete} className="cursor-pointer rounded-xl bg-rose-600 px-4 py-2 font-bold text-white disabled:opacity-60">
                {deleting ? 'Deleting...' : 'Delete'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
