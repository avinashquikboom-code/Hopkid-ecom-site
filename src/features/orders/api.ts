import { z } from 'zod';
import type { Address } from '@/features/addresses/types';
import { apiData, jsonBody } from '@/lib/http';
import { zAmount, zText } from '@/lib/zod';
import { mapOrder } from './mappers';
import { orderSchema } from './schemas';
import type { DeliveryMethod, ShippingOption } from './types';

const shippingOptionSchema = z.object({
  code: z.enum(['standard', 'express']),
  name: zText,
  charge: zAmount,
  estimatedDeliveryTime: zText,
});

/** The admin sets shipping charges, so the site always asks for them. */
export async function fetchShippingOptions(
  cartValue: number,
  pincode?: string
): Promise<ShippingOption[]> {
  const query = new URLSearchParams({ cartValue: String(cartValue) });
  if (pincode) query.set('pincode', pincode);
  return apiData(`/storefront/shipping-options?${query}`, z.array(shippingOptionSchema));
}

export const fetchMyOrders = async () =>
  (await apiData('/orders', z.array(orderSchema))).map(mapOrder);

export async function createWebOrder(payload: {
  items: Array<{ variantId: string; quantity: number }>;
  address: Address;
  paymentMethod: string;
  deliveryMethod: DeliveryMethod;
  couponCode?: string;
  giftCouponCode?: string;
  idempotencyKey: string;
}) {
  const { address, ...order } = payload;
  const body = {
    ...order,
    channel: 'ECOM_WEB',
    shippingAddress: {
      fullName: address.name,
      phone: address.phone,
      line1: address.houseNumber || address.line,
      line2: address.streetAddress || '',
      landmark: address.landmark || '',
      city: address.city,
      state: address.state || '',
      postalCode: address.pincode,
    },
  };
  return mapOrder(await apiData('/orders', orderSchema, jsonBody('POST', body)));
}
