import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { HopkidIcon } from '../components/HopkidIcon';
import { CartItemRow } from '../components/common/OrderComponents';
import { EmptyState, PrimaryButton } from '../components/common/UIPrimitives';
import { useStore } from '../context/StoreContext';

export const CartPage: React.FC = () => {
  const navigate = useNavigate();
  const {
    cart,
    cartCount,
    itemTotal,
    discountAmount,
    shippingFee,
    taxAmount,
    grandTotal,
    appliedCoupon,
    updateCartQty,
    removeFromCart,
    applyCouponCode,
    applyHopKidGiftCoupon,
    removeCoupon,
  } = useStore();

  const [couponInput, setCouponInput] = useState('');
  const [couponMsg, setCouponMsg] = useState<string | null>(null);

  useEffect(() => {
    document.title = `My Cart (${cartCount}) — Hopkid`;
  }, [cartCount]);

  if (cart.length === 0) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
        <EmptyState
          icon="cart"
          title="Your Hopkid cart is empty"
          subtitle="Add adorable kids outfits, hoodies, or toys to get started."
          actionLabel="Continue Shopping"
          onAction={() => navigate('/shop')}
        />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-[1440px] px-4 py-6 sm:px-6">
      <h1 className="mb-6 text-2xl font-extrabold text-[#242424] sm:text-3xl">
        Shopping Cart ({cartCount})
      </h1>

      <div className="grid gap-6 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-8">
          {cart.map((item) => (
            <CartItemRow
              key={`${item.product.id}-${item.size}-${item.color}`}
              item={item}
              onDecrement={() =>
                updateCartQty(item.product.id, item.size, -1)
              }
              onIncrement={() =>
                updateCartQty(item.product.id, item.size, 1)
              }
              onRemove={() => removeFromCart(item.product.id, item.size)}
            />
          ))}
        </div>

        <aside className="space-y-4 lg:col-span-4">
          <div className="rounded-2xl border border-[#EBEBEB] bg-white p-5">
            <h2 className="text-base font-extrabold text-[#242424]">
              Apply Coupon
            </h2>
            <div className="mt-3 flex gap-2">
              <input
                type="text"
                value={couponInput}
                onChange={(e) => setCouponInput(e.target.value)}
                placeholder="Enter WELCOME10 or HOPKID20"
                className="h-10 flex-1 rounded-xl border border-[#EBEBEB] px-3 text-xs font-semibold focus:border-[#3BA38B] focus:outline-none"
              />
              <button
                type="button"
                onClick={async () => {
                  const trimmed = couponInput.trim().toUpperCase();
                  if (trimmed.startsWith('HOPKID-') || /^[A-F0-9]{32,}$/i.test(trimmed)) {
                    const res = await applyHopKidGiftCoupon(couponInput);
                    setCouponMsg(res.message);
                  } else {
                    const res = applyCouponCode(couponInput);
                    setCouponMsg(res.message);
                  }
                }}
                className="rounded-xl bg-[#EBF7F4] px-4 text-xs font-bold text-[#3BA38B] hover:bg-[#3BA38B] hover:text-white"
              >
                Apply
              </button>
            </div>
            {couponMsg && (
              <p className="mt-2 text-xs font-semibold text-[#3BA38B]">
                {couponMsg}
              </p>
            )}
            {appliedCoupon && (
              <div className="mt-2 flex items-center justify-between rounded-xl bg-[#E7F8EA] px-3 py-2 text-xs font-bold text-[#15803D]">
                <span>{appliedCoupon.code} applied</span>
                <button type="button" onClick={removeCoupon}>
                  <HopkidIcon name="close" className="h-4 w-4" />
                </button>
              </div>
            )}
            <Link
              to="/offers"
              className="mt-3 inline-block text-xs font-bold text-[#3BA38B] hover:underline"
            >
              View Available Coupons →
            </Link>
          </div>

          <div className="rounded-2xl border border-[#EBEBEB] bg-white p-5">
            <h2 className="text-base font-extrabold text-[#242424]">
              Order Summary
            </h2>
            <div className="mt-4 space-y-2.5 text-sm">
              <div className="flex justify-between text-[#545454]">
                <span>Item Total</span>
                <span className="font-bold text-[#242424]">₹{itemTotal}</span>
              </div>
              <div className="flex justify-between text-[#22C55E]">
                <span>Discount</span>
                <span className="font-bold">-₹{discountAmount}</span>
              </div>
              <div className="flex justify-between text-[#545454]">
                <span>Shipping</span>
                <span className="font-bold text-[#242424]">
                  {shippingFee === 0 ? 'FREE' : `₹${shippingFee}`}
                </span>
              </div>
              <div className="flex justify-between text-[#545454]">
                <span>Estimated GST (5% incl.)</span>
                <span className="font-bold text-[#242424]">₹{taxAmount}</span>
              </div>
              <div className="flex justify-between border-t border-[#EBEBEB] pt-3 text-base font-extrabold text-[#242424]">
                <span>Total Amount</span>
                <span>₹{grandTotal}</span>
              </div>
            </div>
            <PrimaryButton
              className="mt-5 w-full"
              onClick={() => navigate('/checkout')}
            >
              Proceed to Checkout
            </PrimaryButton>
          </div>
        </aside>
      </div>
    </div>
  );
};
