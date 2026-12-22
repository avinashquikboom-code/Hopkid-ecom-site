import { z } from 'zod';
import { zAmount, zId, zText } from '@/lib/zod';

export const orderSchema = z.object({
  id: zId,
  orderNumber: zText,
  status: zText,
  grandTotal: zAmount,
  createdAt: z.string(),
  updatedAt: z.string().nullish(),
  payments: z.array(z.object({ method: zText })).nullish(),
  shippingAddress: z
    .object({
      line1: zText,
      line2: zText,
      city: zText,
      state: zText,
      postalCode: zText,
    })
    .nullish(),
  items: z
    .array(
      z.object({
        id: zId.optional(),
        variantId: zId.nullish(),
        productName: zText,
        sku: zText,
        unitPrice: zAmount,
        quantity: z.number(),
        variant: z
          .object({
            productId: zId.nullish(),
            size: zText,
            color: zText,
            product: z.object({ images: z.array(z.string()).nullish() }).nullish(),
          })
          .nullish(),
      })
    )
    .nullish(),
});

export type ApiOrder = z.output<typeof orderSchema>;
