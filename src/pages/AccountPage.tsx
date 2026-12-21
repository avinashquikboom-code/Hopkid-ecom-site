import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { HopkidIcon, type HopkidWebIconName } from '../components/HopkidIcon';
import { useStore } from '../context/StoreContext';

export const AccountPage: React.FC = () => {
  const {
    profile,
    orders,
    wishlist,
    addresses,
    isAuthenticated,
    logoutCustomer,
    updateCustomerProfile,
  } = useStore();
  const navigate = useNavigate();
  const [notice, setNotice] = useState<string | null>(null);
  const [editing, setEditing] = useState(false);
  const [fullName, setFullName] = useState(profile.name);
  const [email, setEmail] = useState(profile.email);
  const [phone, setPhone] = useState(profile.phone);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    setFullName(profile.name);
    setEmail(profile.email);
    setPhone(profile.phone);
  }, [profile]);

  useEffect(() => {
    document.title = 'My Account — Hopkid';
  }, []);

  const links: { label: string; to?: string; icon: HopkidWebIconName; info?: string }[] = [
    { label: `My Orders (${orders.length})`, to: '/orders', icon: 'orders' },
    { label: `My Wishlist (${wishlist.length})`, to: '/wishlist', icon: 'heart' },
    { label: `Saved Addresses (${addresses.length})`, to: '/checkout', icon: 'mapPin' },
    { label: 'Payment Methods', to: '/checkout', icon: 'card' },
    { label: 'Coupons & Offers', to: '/offers', icon: 'coupon' },
    {
      label: 'Notifications',
      icon: 'bell',
      info: 'Order & offer alerts are enabled.',
    },
    {
      label: 'Help & Support',
      icon: 'support',
      info: 'Hopkid Care: support@hopkid.in • +91 98765 43210',
    },
    {
      label: 'About Hopkid',
      icon: 'info',
      info: 'Hopkid by Little Laugh — Kids Fashion, Toys & Daily Essentials.',
    },
  ];

  const displayName = isAuthenticated ? (profile.name || profile.email || 'Account') : 'Guest';
  const initials = displayName
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() || '')
    .join('') || 'G';

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-6 sm:px-6">
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-line bg-gradient-to-r from-mint to-[#FFE4D4] p-6">
        <div className="flex items-center gap-4">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-brand text-xl font-extrabold text-white">
            {initials}
          </div>
          <div>
            <h1 className="text-xl font-extrabold text-ink">
              {displayName}
            </h1>
            <p className="text-sm font-semibold text-ink-muted">{isAuthenticated ? (profile.phone || '—') : 'Sign in to manage your account'}</p>
            {isAuthenticated && profile.email && (
              <p className="text-xs text-ink-muted">{profile.email}</p>
            )}
          </div>
        </div>

        {isAuthenticated ? (
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setEditing((v) => !v)}
              className="inline-flex items-center gap-2 rounded-xl border border-brand bg-white px-4 py-2 text-xs font-bold text-brand hover:bg-mint"
            >
              {editing ? 'Cancel' : 'Edit Profile'}
            </button>
            <button
              type="button"
              onClick={() => {
                logoutCustomer();
                navigate('/login');
              }}
              className="inline-flex items-center gap-2 rounded-xl border border-rose-200 bg-white px-4 py-2 text-xs font-bold text-rose-600 hover:bg-rose-50"
            >
              <HopkidIcon name="logout" className="h-4 w-4" />
              Logout
            </button>
          </div>
        ) : (
          <Link
            to="/login"
            className="inline-flex items-center gap-2 rounded-xl bg-brand px-5 py-2.5 text-xs font-bold text-white hover:bg-brand-dark"
          >
            <HopkidIcon name="user" className="h-4 w-4" />
            Login / Sign Up
          </Link>
        )}
      </div>

      {editing && isAuthenticated && (
        <form
          onSubmit={async (e) => {
            e.preventDefault();
            setSaving(true);
            const res = await updateCustomerProfile({ fullName, email, phone });
            setSaving(false);
            if (res.ok) {
              setEditing(false);
              setNotice('Profile updated and synced across your Hopkid account.');
            } else {
              setNotice(res.error || 'Failed to update profile.');
            }
          }}
          className="grid gap-3 rounded-2xl border border-line bg-white p-5 sm:grid-cols-3"
        >
          <input
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="Full Name"
            className="rounded-xl border border-line px-3 py-2 text-sm"
            required
          />
          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email"
            type="email"
            className="rounded-xl border border-line px-3 py-2 text-sm"
            required
          />
          <input
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="Mobile Number"
            className="rounded-xl border border-line px-3 py-2 text-sm"
            required
          />
          <div className="sm:col-span-3 flex justify-end">
            <button
              type="submit"
              disabled={saving}
              className="rounded-xl bg-brand px-5 py-2 text-xs font-bold text-white hover:bg-brand-dark disabled:opacity-60"
            >
              {saving ? 'Saving...' : 'Save Profile'}
            </button>
          </div>
        </form>
      )}

      {notice && (
        <div className="rounded-2xl border border-line bg-mint px-4 py-3 text-sm font-bold text-brand">
          {notice}
        </div>
      )}

      <div className="grid gap-2.5 md:grid-cols-2">
        {links.map((item) =>
          item.to ? (
            <Link
              key={item.label}
              to={item.to}
              className="flex items-center justify-between rounded-2xl border border-line bg-white p-4 transition-colors hover:border-brand"
            >
              <span className="flex items-center gap-3 text-sm font-bold text-ink">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-mint text-brand">
                  <HopkidIcon name={item.icon} className="h-5 w-5" />
                </span>
                {item.label}
              </span>
              <HopkidIcon name="chevronRight" className="h-4 w-4 text-ink-muted" />
            </Link>
          ) : (
            <button
              key={item.label}
              type="button"
              onClick={() => setNotice(item.info ?? null)}
              className="flex items-center justify-between rounded-2xl border border-line bg-white p-4 text-left transition-colors hover:border-brand"
            >
              <span className="flex items-center gap-3 text-sm font-bold text-ink">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-mint text-brand">
                  <HopkidIcon name={item.icon} className="h-5 w-5" />
                </span>
                {item.label}
              </span>
              <HopkidIcon name="chevronRight" className="h-4 w-4 text-ink-muted" />
            </button>
          )
        )}
      </div>
    </div>
  );
};
