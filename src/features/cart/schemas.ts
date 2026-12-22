import { z } from 'zod';
import { zAmount, zId, zText } from '@/lib/zod';

export const cartSchema = z
  .object({
    items: z
      .array(
        z.object({
          id: zId,
          variantId: zId,
          quantity: z.number(),
          variant: z
            .object({
              sku: zText,
              title: zText,
              size: zText,
              color: zText,
              sellingPrice: zAmount,
              mrp: zAmount,
              product: z
                .object({
                  id: zId,
                  name: zText,
                  images: z.array(z.string()).nullish(),
                })
                .nullish(),
            })
            .nullish(),
        })
      )
      .nullish(),
  })
  .nullish();
