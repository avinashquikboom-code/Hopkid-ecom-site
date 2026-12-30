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

const razorpayOrderSchema = z.object({
  alreadyPaid: z.boolean().optional(),
  keyId: zText.optional(),
  environment: z.enum(['test', 'live']).optional(),
  isTest: z.boolean().optional(),
  razorpayOrderId: zText.optional(),
  amount: zAmount.optional(),
  amountPaise: z.number().optional(),
  currency: zText.optional(),
  orderId: z.union([z.number(), z.string()]).optional(),
  orderNo: zText.optional(),
  prefill: z
    .object({
      name: zText.optional(),
      email: zText.optional(),
      contact: zText.optional(),
    })
    .optional(),
});

export async function createRazorpayOrder(orderId: string | number) {
  return apiData(
    `/orders/${encodeURIComponent(String(orderId))}/razorpay/order`,
    razorpayOrderSchema,
    jsonBody('POST', {})
  );
}

export async function verifyRazorpayPayment(
  orderId: string | number,
  payload: {
    razorpayOrderId: string;
    razorpayPaymentId: string;
    razorpaySignature: string;
  }
) {
  return apiData(
    `/orders/${encodeURIComponent(String(orderId))}/razorpay/verify`,
    z.object({
      verified: z.boolean(),
      alreadyPaid: z.boolean().optional(),
      razorpayPaymentId: zText.optional(),
      order: orderSchema,
    }),
    jsonBody('POST', payload)
  );
}

export async function reportRazorpayFailure(
  orderId: string | number,
  payload: { razorpayOrderId?: string; code?: string; description?: string }
) {
  return apiData(
    `/orders/${encodeURIComponent(String(orderId))}/razorpay/failure`,
    z.object({ recorded: z.boolean() }),
    jsonBody('POST', payload)
  );
}
