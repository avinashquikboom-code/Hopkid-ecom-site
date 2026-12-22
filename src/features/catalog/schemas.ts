import { z } from 'zod';
import { zAmount, zFlag, zId, zText } from '@/lib/zod';

const refSchema = z
  .object({ id: zId.optional(), name: zText, slug: zText })
  .nullish();

export const variantSchema = z.object({
  id: zId,
  sku: zText,
  size: z.string().nullish(),
  color: z.string().nullish(),
  ageGroup: z.string().nullish(),
  sellingPrice: zAmount,
  mrp: zAmount,
  stockQty: z.number().nullish(),
});

export const productSchema = z.object({
  id: zId,
  slug: zText,
  name: zText,
  description: zText,
  shortDescription: zText,
  material: zText,
  images: z.array(z.string()).nullish(),
  tags: z.array(z.string()).nullish(),
  basePrice: zAmount,
  mrp: zAmount,
  averageRating: zAmount,
  approvedReviewCount: zAmount,
  inStock: z.boolean().nullish(),
  isFeatured: zFlag,
  isNewArrival: zFlag,
  isBestSeller: zFlag,
  brand: refSchema,
  category: refSchema,
  variants: z
    .array(variantSchema)
    .nullish()
    .transform((v) => v ?? []),
});

export const productDetailSchema = productSchema.extend({
  relatedProducts: z
    .array(productSchema)
    .nullish()
    .transform((v) => v ?? []),
});

export const categorySchema = z.object({
  id: zId,
  name: zText,
  slug: zText,
  imageUrl: z.string().nullish(),
});

export const brandSchema = z.object({
  id: zId,
  name: zText,
  slug: zText,
  logoUrl: z.string().nullish(),
  bannerUrl: z.string().nullish(),
  description: z.string().nullish(),
  isFeatured: zFlag,
  productCount: zAmount,
});

const productList = z
  .array(productSchema)
  .nullish()
  .transform((v) => v ?? []);

export const homeSchema = z.object({
  featuredProducts: productList,
  newArrivals: productList,
  bestSellers: productList,
});

export const productPageSchema = z.object({
  data: z.array(productSchema),
  meta: z
    .object({
      total: z.number(),
      page: z.number(),
      limit: z.number(),
      totalPages: z.number(),
    })
    .nullish(),
});

export type ApiProduct = z.output<typeof productSchema>;
export type ApiCategory = z.output<typeof categorySchema>;
export type ApiBrand = z.output<typeof brandSchema>;
