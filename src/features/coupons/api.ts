import { z } from 'zod';
import { GIFT_COUPON_API_BASE } from '@/config/env';
import { apiData, apiRequest, jsonBody } from '@/lib/http';
import { zAmount, zText } from '@/lib/zod';
import type { StoreCoupon, VerifiedHopKidGiftCoupon } from './types';

const offerSchema = z.object({
  code: zText,
  name: zText,
  description: zText,
  type: zText,
  discountValue: zAmount,
  maxDiscountAmount: zAmount,
  minOrderAmount: zAmount,
  endsAt: z.string().nullish(),
});

const validationSchema = z.object({
  discountTotal: zAmount,
  appliedOffer: offerSchema.nullish(),
});

const formatExpiry = (endsAt?: string | null) =>
  endsAt ? new Date(endsAt).toLocaleDateString('en-IN') : '';

const describeOffer = (o: z.output<typeof offerSchema>) => {
  const value = o.type === 'PERCENTAGE' ? `${o.discountValue}% off` : `₹${o.discountValue} off`;
  return o.minOrderAmount > 0 ? `${value} on orders above ₹${o.minOrderAmount}` : value;
};

export async function fetchStoreCoupons(): Promise<StoreCoupon[]> {
  const offers = await apiData('/ecommerce/coupons', z.array(offerSchema));
  return offers.map((o) => ({
    code: o.code || o.name,
    title: o.name || o.code,
    description: o.description || describeOffer(o),
    discountPercent: o.type === 'PERCENTAGE' ? o.discountValue : 0,
    maxDiscount: o.maxDiscountAmount || o.discountValue,
    minOrderAmount: o.minOrderAmount,
    expiryDate: formatExpiry(o.endsAt),
  }));
}

/** Checks a code against the cart and returns it with the discount it gives. */
export async function validateStoreCoupon(payload: {
  code: string;
  cartSubtotal: number;
  cartItems: Array<{
    productId: string;
    quantity: number;
    unitPrice: number;
    lineSubtotal: number;
  }>;
}): Promise<StoreCoupon> {
  const { discountTotal, appliedOffer: offer } = await apiData(
    '/ecommerce/coupons/validate',
    validationSchema,
    jsonBody('POST', { ...payload, channel: 'ECOM_WEB' })
  );
  const isPercentage = offer?.type === 'PERCENTAGE';
  return {
    code: offer?.code || payload.code,
    title: offer?.name || payload.code,
    description: offer?.description || `Discount ₹${discountTotal}`,
    discountPercent: isPercentage ? offer.discountValue : 0,
    maxDiscount: discountTotal,
    minOrderAmount: offer?.minOrderAmount ?? 0,
    expiryDate: formatExpiry(offer?.endsAt),
    fixedBenefitAmount: discountTotal,
    isGiftCoupon: !isPercentage,
  };
}

async function giftCouponRequest<T>(action: string, payload: unknown): Promise<T> {
  const json = await apiRequest<{ data?: T }>(
    `/hopkid/coupons/${action}`,
    jsonBody('POST', payload),
    { baseUrl: GIFT_COUPON_API_BASE, auth: false }
  );
  return (json.data ?? json) as T;
}

export const verifyHopKidGiftCoupon = (payload: {
  code?: string;
  token?: string;
  guardianMobile?: string;
}) => giftCouponRequest<VerifiedHopKidGiftCoupon>('verify', payload);

export const requestHopKidCashRewardFromSite = (payload: {
  code?: string;
  token?: string;
  guardianMobile: string;
  notes?: string;
}) => giftCouponRequest<unknown>('cash-reward/request', payload);
