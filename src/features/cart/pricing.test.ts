import { expect, it } from 'vitest';
import { partialProduct } from '@/features/catalog/mappers';
import type { StoreCoupon } from '@/features/coupons/types';
import { cartTotals } from './pricing';

const product = partialProduct({ id: '1', name: 'Tee', price: 500 });
const cart = [{ product, size: 'S', color: 'Red', quantity: 2 }];
const coupon: StoreCoupon = {
  code: 'TEN',
  title: '',
  description: '',
  discountPercent: 10,
  maxDiscount: 80,
  minOrderAmount: 900,
  expiryDate: '',
};

it('caps a percentage coupon at its maximum', () => {
  expect(cartTotals(cart, coupon)).toMatchObject({
    cartCount: 2,
    itemTotal: 1000,
    discountAmount: 80,
  });
});

it('ignores a coupon below its minimum order', () => {
  expect(cartTotals(cart, { ...coupon, minOrderAmount: 2000 }).discountAmount).toBe(0);
});

it('never discounts a gift coupon past the cart total', () => {
  const gift = { ...coupon, isGiftCoupon: true, fixedBenefitAmount: 5000 };
  expect(cartTotals(cart, gift).discountAmount).toBe(1000);
});

it('keeps the paise of a discount, so the total matches the server', () => {
  const odd = [{ ...cart[0], product: { ...product, price: 197 } }];
  expect(cartTotals(odd, { ...coupon, minOrderAmount: 0 }).discountAmount).toBe(39.4);
});
