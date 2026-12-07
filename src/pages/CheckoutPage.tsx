import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { HopkidIcon, type HopkidWebIconName } from '../components/HopkidIcon';
import { EmptyState, PrimaryButton } from '../components/common/UIPrimitives';
import { useStore } from '../context/StoreContext';

const PAYMENT_OPTIONS: { id: string; label: string; icon: HopkidWebIconName }[] = [
  { id: 'UPI', label: 'UPI (GPay, PhonePe, Paytm)', icon: 'wallet' },
  { id: 'Credit Card', label: 'Credit Card', icon: 'card' },
  { id: 'Debit Card', label: 'Debit Card', icon: 'card' },
  { id: 'Net Banking', label: 'Net Banking', icon: 'bank' },
  { id: 'Wallet', label: 'Hopkid / Digital Wallet', icon: 'wallet' },
  { id: 'Cash on Delivery', label: 'Cash on Delivery', icon: 'rupee' },
];

export const CheckoutPage: React.FC = () => {
  const navigate = useNavigate();
  const {
    cart,
    addresses,
    addAddress,
    itemTotal,
    discountAmount,
    taxAmount,
    placeOrder,
  } = useStore();

  const [selectedAddressId, setSelectedAddressId] = useState(
    addresses[0]?.id ?? ''
  );
  const [deliveryMethod, setDeliveryMethod] = useState<'standard' | 'express'>(
    'standard'
  );
  const [paymentMethod, setPaymentMethod] = useState('UPI');
  const [addingAddress, setAddingAddress] = useState(false);
  const [newLabel, setNewLabel] = useState('');
  const [newLine, setNewLine] = useState('');
  const [newCity, setNewCity] = useState('');
  const [newPincode, setNewPincode] = useState('');

  useEffect(() => {
    document.title = 'Checkout — Hopkid';
  }, []);

  if (cart.length === 0) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
        <EmptyState
          icon="cart"
          title="No items to checkout"
          subtitle="Add products to your cart before proceeding to checkout."
          actionLabel="Explore Shop"
          onAction={() => navigate('/shop')}
        />
      </div>
    );
  }

  const deliveryFee = deliveryMethod === 'express' ? 49 : 0;
  const totalPayable = Math.max(0, itemTotal - discountAmount + deliveryFee);
  const activeAddress =
    addresses.find((a) => a.id === selectedAddressId) ?? addresses[0];

  const handleSaveAddress = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newLabel.trim() || !newLine.trim()) return;
    addAddress({
      label: newLabel,
      name: 'Priya Sharma',
      phone: '+91 98765 43210',
      line: newLine,
      city: newCity || 'Pune, Maharashtra',
      pincode: newPincode || '411045',
    });
    setAddingAddress(false);
    setNewLabel('');
    setNewLine('');
    setNewCity('');
    setNewPincode('');
  };

  return (
    <div className="mx-auto max-w-[1440px] px-4 py-6 sm:px-6">
      <h1 className="mb-6 text-2xl font-extrabold text-[#242424] sm:text-3xl">
        Secure Checkout
      </h1>

      <div className="grid gap-6 lg:grid-cols-12">
        <div className="space-y-5 lg:col-span-8">
          {/* Address */}
          <section className="rounded-2xl border border-[#EBEBEB] bg-white p-5">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="flex items-center gap-2.5 text-base font-extrabold text-[#242424]">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#3BA38B] text-xs font-extrabold text-white">
                  1
                </span>
                Delivery Address
              </h2>
              <button
                type="button"
                onClick={() => setAddingAddress((p) => !p)}
                className="text-xs font-bold text-[#3BA38B] hover:underline"
              >
                {addingAddress ? 'Cancel' : '+ Add New Address'}
              </button>
            </div>

            {addingAddress && (
              <form
                onSubmit={handleSaveAddress}
                className="mb-4 grid gap-3 rounded-2xl bg-[#EBF7F4]/50 p-4 sm:grid-cols-2"
              >
                <input
                  required
                  value={newLabel}
                  onChange={(e) => setNewLabel(e.target.value)}
                  placeholder="Label (e.g. Home, Office)"
                  className="h-10 rounded-xl border border-[#EBEBEB] bg-white px-3 text-xs font-semibold"
                />
                <input
                  required
                  value={newPincode}
                  onChange={(e) => setNewPincode(e.target.value)}
                  placeholder="Pincode"
                  className="h-10 rounded-xl border border-[#EBEBEB] bg-white px-3 text-xs font-semibold"
                />
                <input
                  required
                  value={newLine}
                  onChange={(e) => setNewLine(e.target.value)}
                  placeholder="Street / Flat / Building"
                  className="h-10 rounded-xl border border-[#EBEBEB] bg-white px-3 text-xs font-semibold sm:col-span-2"
                />
                <input
                  value={newCity}
                  onChange={(e) => setNewCity(e.target.value)}
                  placeholder="City & State"
                  className="h-10 rounded-xl border border-[#EBEBEB] bg-white px-3 text-xs font-semibold"
                />
                <button
                  type="submit"
                  className="h-10 rounded-xl bg-[#3BA38B] text-xs font-bold text-white"
                >
                  Save Address
                </button>
              </form>
            )}

            <div className="grid gap-3 sm:grid-cols-2">
              {addresses.map((addr) => {
                const selected = addr.id === selectedAddressId;
                return (
                  <button
                    key={addr.id}
                    type="button"
                    onClick={() => setSelectedAddressId(addr.id)}
                    className={`rounded-2xl border p-4 text-left transition-all ${
                      selected
                        ? 'border-[#3BA38B] bg-[#EBF7F4]/50'
                        : 'border-[#EBEBEB] bg-white'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <HopkidIcon name="mapPin" className="h-4 w-4 text-[#3BA38B]" />
                      <span className="text-sm font-extrabold text-[#242424]">
                        {addr.label}
                      </span>
                    </div>
                    <p className="mt-1.5 text-xs text-[#545454]">
                      {addr.line}, {addr.city} - {addr.pincode}
                    </p>
                  </button>
                );
              })}
            </div>
          </section>

          {/* Delivery */}
          <section className="rounded-2xl border border-[#EBEBEB] bg-white p-5">
            <h2 className="mb-3 flex items-center gap-2.5 text-base font-extrabold text-[#242424]">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#3BA38B] text-xs font-extrabold text-white">
                2
              </span>
              Delivery Options
            </h2>
            <div className="grid gap-3 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => setDeliveryMethod('standard')}
                className={`flex items-center justify-between rounded-2xl border p-4 text-left ${
                  deliveryMethod === 'standard'
                    ? 'border-[#3BA38B] bg-[#EBF7F4]/50'
                    : 'border-[#EBEBEB]'
                }`}
              >
                <div>
                  <p className="text-sm font-bold text-[#242424]">
                    Standard Delivery
                  </p>
                  <p className="text-xs text-[#545454]">3–5 Business Days</p>
                </div>
                <span className="text-xs font-extrabold text-[#22C55E]">FREE</span>
              </button>
              <button
                type="button"
                onClick={() => setDeliveryMethod('express')}
                className={`flex items-center justify-between rounded-2xl border p-4 text-left ${
                  deliveryMethod === 'express'
                    ? 'border-[#3BA38B] bg-[#EBF7F4]/50'
                    : 'border-[#EBEBEB]'
                }`}
              >
                <div>
                  <p className="text-sm font-bold text-[#242424]">
                    Express Delivery
                  </p>
                  <p className="text-xs text-[#545454]">1–2 Business Days</p>
                </div>
                <span className="text-xs font-extrabold text-[#242424]">₹49</span>
              </button>
            </div>
          </section>

          {/* Payment */}
          <section className="rounded-2xl border border-[#EBEBEB] bg-white p-5">
            <h2 className="mb-3 flex items-center gap-2.5 text-base font-extrabold text-[#242424]">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#3BA38B] text-xs font-extrabold text-white">
                3
              </span>
              Payment Method
            </h2>
            <div className="grid gap-2.5 sm:grid-cols-2">
              {PAYMENT_OPTIONS.map((opt) => {
                const selected = paymentMethod === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setPaymentMethod(opt.id)}
                    className={`flex items-center gap-3 rounded-xl border p-3.5 text-left ${
                      selected
                        ? 'border-[#3BA38B] bg-[#EBF7F4]/50'
                        : 'border-[#EBEBEB]'
                    }`}
                  >
                    <HopkidIcon name={opt.icon} className="h-5 w-5 text-[#3BA38B]" />
                    <span className="text-xs font-bold text-[#242424]">
                      {opt.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </section>
        </div>

        {/* Summary */}
        <aside className="lg:col-span-4">
          <div className="sticky top-24 rounded-2xl border border-[#EBEBEB] bg-white p-5">
            <h2 className="text-base font-extrabold text-[#242424]">
              Order Summary
            </h2>
            <div className="mt-4 space-y-2.5 text-sm">
              <div className="flex justify-between text-[#545454]">
                <span>Items ({cart.length})</span>
                <span className="font-bold text-[#242424]">₹{itemTotal}</span>
              </div>
              <div className="flex justify-between text-[#22C55E]">
                <span>Discount</span>
                <span className="font-bold">-₹{discountAmount}</span>
              </div>
              <div className="flex justify-between text-[#545454]">
                <span>Shipping</span>
                <span className="font-bold text-[#242424]">
                  {deliveryFee === 0 ? 'FREE' : `₹${deliveryFee}`}
                </span>
              </div>
              <div className="flex justify-between text-[#545454]">
                <span>Taxes (incl.)</span>
                <span className="font-bold text-[#242424]">₹{taxAmount}</span>
              </div>
              <div className="flex justify-between border-t border-[#EBEBEB] pt-3 text-base font-extrabold text-[#242424]">
                <span>Total Amount</span>
                <span>₹{totalPayable}</span>
              </div>
            </div>
            <PrimaryButton
              className="mt-5 w-full"
              onClick={() => {
                const order = placeOrder({
                  address: activeAddress
                    ? `${activeAddress.line}, ${activeAddress.city} - ${activeAddress.pincode}`
                    : 'Default Address',
                  paymentMethod,
                  deliveryFee,
                });
                navigate(`/order-success/${encodeURIComponent(order.id)}`);
              }}
            >
              Pay ₹{totalPayable}
            </PrimaryButton>
          </div>
        </aside>
      </div>
    </div>
  );
};
