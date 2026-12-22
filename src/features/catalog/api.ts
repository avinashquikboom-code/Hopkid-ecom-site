import { z } from 'zod';
import { apiData, apiRequest } from '@/lib/http';
import { mapBrand, mapCategory, mapProduct } from './mappers';
import {
  brandSchema,
  categorySchema,
  homeSchema,
  productDetailSchema,
  productPageSchema,
} from './schemas';
import type { StoreBrand, StoreCategory, StoreProduct, StoreProductQuery } from './types';

export interface ProductPage {
  items: StoreProduct[];
  meta: { total: number; page: number; limit: number; totalPages: number };
}

export async function fetchStoreProductsPaginated(
  params: StoreProductQuery = {}
): Promise<ProductPage> {
  const query = new URLSearchParams();
  for (const [key, value] of Object.entries(params)) {
    if (value !== undefined && value !== '' && value !== false) query.set(key, String(value));
  }
  const qs = query.toString();
  const json = productPageSchema.parse(
    await apiRequest(`/storefront/products${qs ? `?${qs}` : ''}`)
  );
  return {
    items: json.data.map(mapProduct),
    meta: json.meta ?? {
      total: json.data.length,
      page: params.page ?? 1,
      limit: params.limit ?? 20,
      totalPages: 1,
    },
  };
}

export async function fetchStoreProductBySlug(
  idOrSlug: string
): Promise<{ product: StoreProduct; relatedProducts: StoreProduct[] }> {
  const raw = await apiData(
    `/storefront/products/${encodeURIComponent(idOrSlug)}`,
    productDetailSchema
  );
  return { product: mapProduct(raw), relatedProducts: raw.relatedProducts.map(mapProduct) };
}

/** Loads several products by id and skips any that no longer exist. */
export async function fetchStoreProductsByIds(ids: string[]): Promise<StoreProduct[]> {
  const results = await Promise.allSettled(ids.map(fetchStoreProductBySlug));
  return results.flatMap((r) => (r.status === 'fulfilled' ? [r.value.product] : []));
}

export async function fetchStorefrontHome() {
  const home = await apiData('/storefront/home', homeSchema);
  return {
    featuredProducts: home.featuredProducts.map(mapProduct),
    newArrivals: home.newArrivals.map(mapProduct),
    bestSellers: home.bestSellers.map(mapProduct),
  };
}

export async function fetchStoreCategories(): Promise<StoreCategory[]> {
  return (await apiData('/storefront/categories', z.array(categorySchema))).map(mapCategory);
}

export async function fetchStoreBrands(): Promise<StoreBrand[]> {
  return (await apiData('/storefront/brands', z.array(brandSchema))).map(mapBrand);
}
