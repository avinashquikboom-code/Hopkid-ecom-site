import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { RiArrowRightLine, RiCheckLine, RiLoader4Line, RiShieldCheckLine } from '@remixicon/react';
import { HopkidIcon } from '@/components/ui/HopkidIcon';
import { CartItemRow } from '@/features/orders/components/OrderComponents';
import { EmptyState } from '@/components/ui/UIPrimitives';
import { toPaise } from '@/features/cart/pricing';
import type { CartItem } from '@/features/cart/types';
import { fetchShippingOptions } from '@/features/orders/api';
import { useQuery } from '@/hooks/useQuery';
import { useStore } from '@/store/StoreContext';

export const CartPage: React.FC = () => {
  const navigate = useNavigate();
  const {
    cart,
    cartCount,
    itemTotal,
    discountAmount,
    taxAmount,
    appliedCoupon,
    updateCartQty,
    removeFromCart,
    applyCouponCode,
    applyHopKidGiftCoupon,
    removeCoupon,
  } = useStore();

  const { data: shippingOptions } = useQuery(() => fetchShippingOptions(itemTotal), [itemTotal]);
  const shipping = shippingOptions?.find((o) => o.code === 'standard')?.charge;
  const grandTotal = toPaise(Math.max(0, itemTotal - discountAmount + (shipping ?? 0)));

  const [couponInput, setCouponInput] = useState('');
  const [couponMsg, setCouponMsg] = useState<{ text: string; ok: boolean } | null>(null);
  const [applyingCoupon, setApplyingCoupon] = useState(false);
  const [removingKey, setRemovingKey] = useState<string | null>(null);
  const [checkingOut, setCheckingOut] = useState(false);

  useEffect(() => {
    document.title = `My Cart (${cartCount}) — Hopkid`;
  }, [cartCount]);

  if (cart.length === 0) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 animate-auth-fade-up">
        <EmptyState
          icon="cart"
          title="Your bag is waiting for something cute!"
          subtitle="Add adorable kids outfits, hoodies, or toys to get started."
          actionLabel="Continue Shopping"
          onAction={() => navigate('/shop')}
        />
      </div>
    );
  }

  const handleApplyCoupon = async () => {
    if (!couponInput.trim() || applyingCoupon) return;
    setApplyingCoupon(true);
    setCouponMsg(null);
    try {
      const trimmed = couponInput.trim().toUpperCase();
      const res =
        trimmed.startsWith('HOPKID-') || /^[A-F0-9]{32,}$/i.test(trimmed)
          ? await applyHopKidGiftCoupon(couponInput)
          : await applyCouponCode(couponInput);
      setCouponMsg({ text: res.message, ok: Boolean(res.ok) });
    } catch (err) {
      setCouponMsg({
        text: err instanceof Error ? err.message : 'Unable to apply coupon.',
        ok: false,
      });
    } finally {
      setApplyingCoupon(false);
    }
  };

  const handleRemove = (itemKey: string, item: CartItem) => {
    setRemovingKey(itemKey);
    setTimeout(() => {
      removeFromCart(item);
      setRemovingKey(null);
    }, 260);
  };

  const handleProceedCheckout = () => {
    if (checkingOut) return;
    setCheckingOut(true);
    navigate('/checkout');
  };

  return (
    <div className="mx-auto max-w-[1440px] px-4 py-6 pb-28 sm:px-6 lg:pb-10">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-2 animate-auth-fade-up">
        <div>
          <h1 className="font-brand text-2xl font-bold text-ink sm:text-3xl">
            Shopping Cart ({cartCount})
          </h1>
          <p className="mt-0.5 text-xs text-ink-muted">
            Review your items, apply coupons and proceed securely to checkout.
          </p>
        </div>
        <Link
          to="/shop"
          className="text-xs font-bold text-brand hover:underline"
        >
          ← Continue Shopping
        </Link>
      </div>

      <div className="grid gap-6 lg:grid-cols-12 lg:items-start">
        {/* Left: Cart Items */}
        <div className="space-y-4 lg:col-span-8">
          {cart.map((item, idx) => {
            const key = `${item.product.id}-${item.size}-${item.color}`;
            const isRemoving = removingKey === key;
            return (
              <div
                key={key}
                style={{ animationDelay: `${Math.min(idx * 70, 350)}ms` }}
                className={`cart-3d-wrap animate-cart-card max-h-[360px] ${
                  isRemoving ? 'cart-item-removing' : ''
                }`}
              >
                <div className="cart-3d-inner rounded-2xl">
                  <CartItemRow
                    item={item}
                    onDecrement={() => updateCartQty(item, -1)}
                    onIncrement={() => updateCartQty(item, 1)}
                    onRemove={() => handleRemove(key, item)}
                  />
                </div>
              </div>
            );
          })}
        </div>

        {/* Right: Sticky Coupon + Order Summary */}
        <aside className="space-y-4 lg:col-span-4 lg:sticky lg:top-24 animate-cart-summary">
          {/* Coupon Card */}
          <div className="rounded-2xl border border-line bg-white p-5 shadow-2xs transition-shadow hover:shadow-md">
            <h2 className="text-base font-extrabold text-ink">Apply Coupon</h2>
            <div className="mt-3 flex gap-2">
              <input
                type="text"
                value={couponInput}
                onChange={(e) => {
                  setCouponInput(e.target.value);
                  if (couponMsg) setCouponMsg(null);
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') handleApplyCoupon();
                }}
                placeholder="Enter coupon code"
                className="h-10 flex-1 rounded-xl border border-line px-3 text-xs font-semibold uppercase transition-[border-color,box-shadow] focus:border-brand focus:ring-3 focus:ring-brand/15 focus:outline-none"
              />
              <button
                type="button"
                disabled={applyingCoupon || !couponInput.trim()}
                onClick={handleApplyCoupon}
                className="inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-xl bg-mint px-4 text-xs font-bold text-brand transition-colors hover:bg-brand hover:text-white disabled:opacity-50"
              >
                {applyingCoupon && <RiLoader4Line className="h-3.5 w-3.5 animate-spin" />}
                Apply
              </button>
            </div>

            {couponMsg && (
              <p
                role="status"
                className={`mt-2 flex items-center gap-1.5 text-xs font-semibold animate-auth-fade-in ${
                  couponMsg.ok ? 'text-[#15803D]' : 'text-rose-600'
                }`}
              >
                {couponMsg.ok && <RiCheckLine className="h-3.5 w-3.5" />}
                {couponMsg.text}
              </p>
            )}

            {appliedCoupon && (
              <div className="mt-2.5 flex items-center justify-between rounded-xl border border-[#BBF7D0] bg-[#E7F8EA] px-3 py-2 text-xs font-bold text-[#15803D] animate-auth-fade-in">
                <span className="inline-flex items-center gap-1.5">
                  <RiCheckLine className="h-4 w-4" />
                  {appliedCoupon.code} applied (-₹{discountAmount})
                </span>
                <button
                  type="button"
                  onClick={removeCoupon}
                  aria-label="Remove coupon"
                  className="cursor-pointer rounded-md p-0.5 hover:bg-white/60"
                >
                  <HopkidIcon name="close" className="h-4 w-4" />
                </button>
              </div>
            )}

            <Link
              to="/offers"
              className="mt-3 inline-block text-xs font-bold text-brand hover:underline"
            >
              View Available Coupons →
            </Link>
          </div>

          {/* Order Summary Card */}
          <div className="rounded-2xl border border-line bg-white p-5 shadow-2xs transition-shadow hover:shadow-md">
            <h2 className="text-base font-extrabold text-ink">Order Summary</h2>
            <div className="mt-4 space-y-2.5 text-sm">
              <div className="flex justify-between text-ink-muted">
                <span>Item Total</span>
                <span className="font-bold text-ink tabular-nums">₹{itemTotal}</span>
              </div>
              <div className="flex justify-between text-[#22C55E]">
                <span>Discount</span>
                <span className="font-bold tabular-nums">-₹{discountAmount}</span>
              </div>
              <div className="flex justify-between text-ink-muted">
                <span>Shipping</span>
                <span className="font-bold text-ink tabular-nums">
                  {shipping === undefined
                    ? 'Calculated at checkout'
                    : shipping === 0
                      ? 'FREE'
                      : `₹${shipping}`}
                </span>
              </div>
              <div className="flex justify-between text-ink-muted">
                <span>Estimated GST (5% incl.)</span>
                <span className="font-bold text-ink tabular-nums">₹{taxAmount}</span>
              </div>
              <div className="flex justify-between border-t border-line pt-3 text-base font-extrabold text-ink">
                <span>Total Amount</span>
                <span className="tabular-nums text-brand-dark">₹{grandTotal}</span>
              </div>
            </div>

            <button
              type="button"
              disabled={checkingOut}
              onClick={handleProceedCheckout}
              style={{
                backgroundImage: 'linear-gradient(90deg, #3C9F89 0%, #087C68 50%, #3C9F89 100%)',
              }}
              className="cart-checkout-btn mt-5 flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-xl text-sm font-bold text-white shadow-md disabled:opacity-60"
            >
              {checkingOut ? (
                <RiLoader4Line className="h-4 w-4 animate-spin" />
              ) : (
                <>
                  <span>Proceed to Checkout</span>
                  <RiArrowRightLine className="h-4 w-4" />
                </>
              )}
            </button>

            <p className="mt-3 flex items-center justify-center gap-1.5 text-[11px] font-medium text-ink-muted">
              <RiShieldCheckLine className="h-4 w-4 text-brand" />
              Safe &amp; encrypted payments
            </p>
          </div>
        </aside>
      </div>

      {/* Mobile Sticky Bottom Checkout Bar */}
      <div className="fixed inset-x-0 bottom-0 z-30 flex items-center justify-between gap-3 border-t border-line bg-white/95 px-4 py-3 shadow-[0_-6px_24px_rgba(0,0,0,0.06)] backdrop-blur-md lg:hidden">
        <div>
          <p className="text-[11px] font-semibold text-ink-muted">Total ({cartCount} items)</p>
          <p className="text-lg font-extrabold leading-tight text-brand-dark tabular-nums">
            ₹{grandTotal}
          </p>
        </div>
        <button
          type="button"
          disabled={checkingOut}
          onClick={handleProceedCheckout}
          className="inline-flex h-11 cursor-pointer items-center gap-1.5 rounded-xl bg-brand px-5 text-xs font-bold text-white shadow-sm hover:bg-brand-dark disabled:opacity-60"
        >
          <span>Checkout</span>
          <RiArrowRightLine className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
};
