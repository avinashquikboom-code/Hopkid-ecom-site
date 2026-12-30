import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { HopkidIcon, type HopkidWebIconName } from '@/components/ui/HopkidIcon';
import { EmptyState, PrimaryButton } from '@/components/ui/UIPrimitives';
import type { DeliveryMethod } from '@/features/orders/types';
import { toPaise } from '@/features/cart/pricing';
import {
  createRazorpayOrder,
  fetchShippingOptions,
  reportRazorpayFailure,
  verifyRazorpayPayment,
} from '@/features/orders/api';
import { loadRazorpayScript } from '@/features/orders/razorpay';
import { useQuery } from '@/hooks/useQuery';
import { useStore } from '@/store/StoreContext';

const PAYMENT_OPTIONS: { id: string; label: string; icon: HopkidWebIconName }[] = [
  { id: 'UPI', label: 'UPI (GPay, PhonePe, Paytm)', icon: 'wallet' },
  { id: 'Credit Card', label: 'Credit Card', icon: 'card' },
  { id: 'Debit Card', label: 'Debit Card', icon: 'card' },
  { id: 'Net Banking', label: 'Net Banking', icon: 'bank' },
  { id: 'Wallet', label: 'Hopkid / Digital Wallet', icon: 'wallet' },
  { id: 'Cash on Delivery', label: 'Cash on Delivery', icon: 'rupee' },
];

const EMPTY_ADDRESS = { name: '', phone: '', line: '', city: '', state: '', pincode: '' };
type AddressForm = typeof EMPTY_ADDRESS;

const ADDRESS_FIELDS: { key: keyof AddressForm; label: string; wide?: boolean }[] = [
  { key: 'name', label: 'Full Name' },
  { key: 'phone', label: 'Mobile Number' },
  { key: 'line', label: 'House / Flat / Street', wide: true },
  { key: 'city', label: 'City' },
  { key: 'state', label: 'State' },
  { key: 'pincode', label: 'PIN Code' },
];

export const CheckoutPage: React.FC = () => {
  const navigate = useNavigate();
  const {
    cart,
    addresses,
    addAddress,
    profile,
    itemTotal,
    discountAmount,
    taxAmount,
    placeOrder,
  } = useStore();

  const [selectedAddressId, setSelectedAddressId] = useState('');
  const [deliveryMethod, setDeliveryMethod] = useState<DeliveryMethod>('standard');
  const [paymentMethod, setPaymentMethod] = useState('UPI');
  const [addingAddress, setAddingAddress] = useState(false);
  const [form, setForm] = useState<AddressForm>(EMPTY_ADDRESS);
  const [addressError, setAddressError] = useState<string | null>(null);
  const [orderError, setOrderError] = useState<string | null>(null);
  const [placing, setPlacing] = useState(false);

  const activeAddress =
    addresses.find((a) => a.id === selectedAddressId) ??
    addresses.find((a) => a.isDefault) ??
    addresses[0];
  const {
    data: shippingOptions,
    error: shippingError,
    reload: reloadShipping,
  } = useQuery(
    () => fetchShippingOptions(itemTotal, activeAddress?.pincode),
    [itemTotal, activeAddress?.pincode]
  );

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

  const shipping =
    shippingOptions?.find((o) => o.code === deliveryMethod) ?? shippingOptions?.[0];
  const deliveryFee = shipping?.charge ?? 0;
  const totalPayable = toPaise(Math.max(0, itemTotal - discountAmount + deliveryFee));

  const toggleAddressForm = () => {
    setAddressError(null);
    setForm({ ...EMPTY_ADDRESS, name: profile.name, phone: profile.phone });
    setAddingAddress((open) => !open);
  };

  const handleSaveAddress = async (e: React.FormEvent) => {
    e.preventDefault();
    setAddressError(null);
    try {
      const saved = await addAddress({ ...form, label: 'Home' });
      setSelectedAddressId(saved.id);
      setAddingAddress(false);
    } catch (err) {
      setAddressError(err instanceof Error ? err.message : 'Unable to save this address.');
    }
  };

  const handlePlaceOrder = async () => {
    if (placing || !shipping) return;
    if (!activeAddress) {
      setOrderError('Please add a delivery address first.');
      return;
    }
    setPlacing(true);
    setOrderError(null);
    try {
      const order = await placeOrder({
        address: activeAddress,
        paymentMethod,
        deliveryMethod: shipping.code,
      });

      const isCod = paymentMethod.toLowerCase().includes('cash');
      if (isCod) {
        navigate(`/order-success/${encodeURIComponent(order.id)}`);
        return;
      }

      // Online payment flow via shared backend Razorpay service
      const loaded = await loadRazorpayScript();
      if (!loaded || !window.Razorpay) {
        setOrderError('Unable to load Razorpay Checkout. Your order is saved as pending — please retry payment from your orders.');
        setPlacing(false);
        return;
      }

      const rzp = await createRazorpayOrder(order.id);
      if (rzp.alreadyPaid) {
        navigate(`/order-success/${encodeURIComponent(order.id)}`);
        return;
      }
      if (!rzp.keyId || !rzp.razorpayOrderId || !rzp.amountPaise) {
        setOrderError('Razorpay payment session could not be initialized. Please try again.');
        setPlacing(false);
        return;
      }

      const options = {
        key: rzp.keyId,
        amount: rzp.amountPaise,
        currency: rzp.currency || 'INR',
        name: 'Hopkid',
        description: `Order ${rzp.orderNo || order.id}${rzp.isTest ? ' (Test Mode)' : ''}`,
        order_id: rzp.razorpayOrderId,
        prefill: {
          name: rzp.prefill?.name || activeAddress.name || '',
          email: rzp.prefill?.email || '',
          contact: rzp.prefill?.contact || activeAddress.phone || '',
        },
        theme: { color: '#3C9F89' },
        handler: async (response: {
          razorpay_order_id: string;
          razorpay_payment_id: string;
          razorpay_signature: string;
        }) => {
          try {
            await verifyRazorpayPayment(order.id, {
              razorpayOrderId: response.razorpay_order_id,
              razorpayPaymentId: response.razorpay_payment_id,
              razorpaySignature: response.razorpay_signature,
            });
            navigate(`/order-success/${encodeURIComponent(order.id)}`);
          } catch (verifyErr) {
            setOrderError(
              verifyErr instanceof Error
                ? verifyErr.message
                : 'Payment verification failed. Please contact support with your payment reference.'
            );
            setPlacing(false);
          }
        },
        modal: {
          ondismiss: () => {
            void reportRazorpayFailure(order.id, {
              razorpayOrderId: rzp.razorpayOrderId,
              code: 'PAYMENT_CANCELLED',
              description: 'Payment cancelled by customer.',
            }).catch(() => {});
            setOrderError('Payment was cancelled. Your order is saved as pending and you can retry payment anytime.');
            setPlacing(false);
          },
        },
      };

      const checkout = new window.Razorpay(options);
      checkout.on('payment.failed', (resp: any) => {
        const errInfo = resp?.error || {};
        void reportRazorpayFailure(order.id, {
          razorpayOrderId: rzp.razorpayOrderId,
          code: errInfo.code,
          description: errInfo.description || 'Payment failed.',
        }).catch(() => {});
        setOrderError(errInfo.description || 'Payment failed. Please retry.');
        setPlacing(false);
      });
      checkout.open();
    } catch (err) {
      setOrderError(err instanceof Error ? err.message : 'Unable to place your order.');
      setPlacing(false);
    }
  };

  return (
    <div className="mx-auto max-w-[1440px] px-4 py-6 sm:px-6">
      <h1 className="mb-6 text-2xl font-extrabold text-ink sm:text-3xl">
        Secure Checkout
      </h1>

      <div className="grid gap-6 lg:grid-cols-12">
        <div className="space-y-5 lg:col-span-8">
          {/* Address */}
          <section className="rounded-2xl border border-line bg-white p-5">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="flex items-center gap-2.5 text-base font-extrabold text-ink">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-brand text-xs font-extrabold text-white">
                  1
                </span>
                Delivery Address
              </h2>
              <button
                type="button"
                onClick={toggleAddressForm}
                className="text-xs font-bold text-brand hover:underline"
              >
                {addingAddress ? 'Cancel' : '+ Add New Address'}
              </button>
            </div>

            {addingAddress && (
              <form
                onSubmit={handleSaveAddress}
                className="mb-4 grid gap-3 rounded-2xl bg-mint/50 p-4 sm:grid-cols-2"
              >
                {ADDRESS_FIELDS.map(({ key, label, wide }) => (
                  <input
                    key={key}
                    required
                    aria-label={label}
                    placeholder={label}
                    value={form[key]}
                    onChange={(e) => setForm((f) => ({ ...f, [key]: e.target.value }))}
                    className={`h-10 rounded-xl border border-line bg-white px-3 text-xs font-semibold ${
                      wide ? 'sm:col-span-2' : ''
                    }`}
                  />
                ))}
                {addressError && (
                  <p role="alert" className="text-xs font-semibold text-rose-600 sm:col-span-2">
                    {addressError}
                  </p>
                )}
                <button
                  type="submit"
                  className="h-10 rounded-xl bg-brand text-xs font-bold text-white"
                >
                  Save Address
                </button>
              </form>
            )}

            <div className="grid gap-3 sm:grid-cols-2">
              {addresses.map((addr) => {
                const selected = addr.id === activeAddress?.id;
                return (
                  <button
                    key={addr.id}
                    type="button"
                    onClick={() => setSelectedAddressId(addr.id)}
                    className={`rounded-2xl border p-4 text-left transition-all ${
                      selected
                        ? 'border-brand bg-mint/50'
                        : 'border-line bg-white'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <HopkidIcon name="mapPin" className="h-4 w-4 text-brand" />
                      <span className="text-sm font-extrabold text-ink">
                        {addr.label}
                      </span>
                    </div>
                    <p className="mt-1.5 text-xs text-ink-muted">
                      {addr.line}, {addr.city} - {addr.pincode}
                    </p>
                  </button>
                );
              })}
            </div>
          </section>

          {/* Delivery */}
          <section className="rounded-2xl border border-line bg-white p-5">
            <h2 className="mb-3 flex items-center gap-2.5 text-base font-extrabold text-ink">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-brand text-xs font-extrabold text-white">
                2
              </span>
              Delivery Options
            </h2>
            <div className="grid gap-3 sm:grid-cols-2">
              {shippingOptions?.map((option) => (
                <button
                  key={option.code}
                  type="button"
                  onClick={() => setDeliveryMethod(option.code)}
                  className={`flex items-center justify-between rounded-2xl border p-4 text-left ${
                    option.code === shipping?.code ? 'border-brand bg-mint/50' : 'border-line'
                  }`}
                >
                  <div>
                    <p className="text-sm font-bold text-ink">{option.name}</p>
                    <p className="text-xs text-ink-muted">{option.estimatedDeliveryTime}</p>
                  </div>
                  <span
                    className={`text-xs font-extrabold ${
                      option.charge === 0 ? 'text-[#22C55E]' : 'text-ink'
                    }`}
                  >
                    {option.charge === 0 ? 'FREE' : `₹${option.charge}`}
                  </span>
                </button>
              ))}
              {(shippingError || shippingOptions?.length === 0) && (
                <p role="alert" className="text-xs font-semibold text-rose-600 sm:col-span-2">
                  We couldn&apos;t load delivery options for this address.{' '}
                  <button type="button" onClick={reloadShipping} className="font-bold underline">
                    Try again
                  </button>
                </p>
              )}
            </div>
          </section>

          {/* Payment */}
          <section className="rounded-2xl border border-line bg-white p-5">
            <h2 className="mb-3 flex items-center gap-2.5 text-base font-extrabold text-ink">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-brand text-xs font-extrabold text-white">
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
                        ? 'border-brand bg-mint/50'
                        : 'border-line'
                    }`}
                  >
                    <HopkidIcon name={opt.icon} className="h-5 w-5 text-brand" />
                    <span className="text-xs font-bold text-ink">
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
          <div className="sticky top-24 rounded-2xl border border-line bg-white p-5">
            <h2 className="text-base font-extrabold text-ink">
              Order Summary
            </h2>
            <div className="mt-4 space-y-2.5 text-sm">
              <div className="flex justify-between text-ink-muted">
                <span>Items ({cart.length})</span>
                <span className="font-bold text-ink">₹{itemTotal}</span>
              </div>
              <div className="flex justify-between text-[#22C55E]">
                <span>Discount</span>
                <span className="font-bold">-₹{discountAmount}</span>
              </div>
              <div className="flex justify-between text-ink-muted">
                <span>Shipping</span>
                <span className="font-bold text-ink">
                  {!shipping ? '—' : deliveryFee === 0 ? 'FREE' : `₹${deliveryFee}`}
                </span>
              </div>
              <div className="flex justify-between text-ink-muted">
                <span>Taxes (incl.)</span>
                <span className="font-bold text-ink">₹{taxAmount}</span>
              </div>
              <div className="flex justify-between border-t border-line pt-3 text-base font-extrabold text-ink">
                <span>Total Amount</span>
                <span>₹{totalPayable}</span>
              </div>
            </div>
            {orderError && (
              <p role="alert" className="mt-4 text-xs font-semibold text-rose-600">
                {orderError}
              </p>
            )}
            <PrimaryButton
              className="mt-5 w-full"
              disabled={placing || !shipping}
              onClick={handlePlaceOrder}
            >
              {placing ? 'Placing your order…' : `Place Order · ₹${totalPayable}`}
            </PrimaryButton>
          </div>
        </aside>
      </div>
    </div>
  );
};
