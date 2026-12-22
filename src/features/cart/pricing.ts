import type { StoreCoupon } from '@/features/coupons/types';
import type { CartItem } from './types';

const GST_RATE = 0.05;

/** Rounds to two decimals, as the server does. */
export const toPaise = (amount: number) => Math.round(amount * 100) / 100;

function couponDiscount(coupon: StoreCoupon | null, itemTotal: number): number {
  if (!coupon) return 0;
  if (coupon.isGiftCoupon) return Math.min(coupon.fixedBenefitAmount ?? 1000, itemTotal);
  if (itemTotal < coupon.minOrderAmount) return 0;
  return Math.min(coupon.maxDiscount, toPaise((itemTotal * coupon.discountPercent) / 100));
}

/** Totals before shipping. The server works out the final amount on its own. */
export function cartTotals(cart: CartItem[], coupon: StoreCoupon | null) {
  const cartCount = cart.reduce((sum, i) => sum + i.quantity, 0);
  const itemTotal = cart.reduce((sum, i) => sum + i.product.price * i.quantity, 0);
  const discountAmount = couponDiscount(coupon, itemTotal);
  return {
    cartCount,
    itemTotal,
    discountAmount,
    taxAmount: Math.round((itemTotal - discountAmount) * GST_RATE),
  };
}
