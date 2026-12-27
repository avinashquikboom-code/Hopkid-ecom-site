import { z } from 'zod';
import { apiData, apiRequest } from '@/lib/http';
import { resolveMediaUrl } from '@/lib/media';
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

export interface StoreBanner {
  id: string;
  title: string;
  subtitle?: string | null;
  description?: string | null;
  imageUrl?: string | null;
  desktopImageUrl?: string | null;
  tabletImageUrl?: string | null;
  mobileImageUrl?: string | null;
  ctaText?: string | null;
  redirectType?: string | null;
  linkUrl?: string | null;
  showPrimaryCta?: boolean;
  showSecondaryCta?: boolean;
  secondaryCtaText?: string | null;
  secondaryLinkUrl?: string | null;
  placement: string;
  priority: number;
}

export interface StoreSizeGuide {
  id: string;
  name: string;
  description?: string | null;
  genderAgeGroup?: string | null;
  measurementUnit: 'INCHES' | 'CM';
  displayType: 'TABLE' | 'IMAGE' | 'BOTH';
  imageUrl?: string | null;
  mobileImageUrl?: string | null;
  instructions?: string | null;
  notes?: string | null;
  columns: { id: string; columnName: string; displayOrder: number }[];
  rows: { id: string; sizeLabel: string; measurementValues: Record<string, string>; displayOrder: number }[];
  matchedBy?: 'product' | 'subcategory' | 'category';
}

export async function fetchProductSizeGuide(idOrSlug: string): Promise<StoreSizeGuide | null> {
  const res = await apiRequest<{ data?: StoreSizeGuide | null }>(
    `/storefront/products/${encodeURIComponent(idOrSlug)}/size-guide`
  );
  const g = res?.data;
  if (!g) return null;
  return {
    ...g,
    imageUrl: g.imageUrl ? resolveMediaUrl(g.imageUrl) : null,
    mobileImageUrl: g.mobileImageUrl ? resolveMediaUrl(g.mobileImageUrl) : null,
  };
}

export async function fetchStorefrontBanners(
  channel: 'WEB' | 'APP' = 'WEB',
  placement = 'HOME_HERO'
): Promise<StoreBanner[]> {
  const qs = new URLSearchParams({ channel, placement });
  const res = await apiRequest<any>(`/storefront/banners?${qs.toString()}`);
  const list = Array.isArray(res?.data) ? res.data : Array.isArray(res) ? res : [];
  return list.map((b: any) => ({
    ...b,
    id: String(b.id),
    showPrimaryCta: Boolean(b.showPrimaryCta === true),
    showSecondaryCta: Boolean(b.showSecondaryCta === true),
    secondaryCtaText: b.secondaryCtaText ?? null,
    secondaryLinkUrl: b.secondaryLinkUrl ?? null,
    imageUrl: b.imageUrl ? resolveMediaUrl(b.imageUrl) : null,
    desktopImageUrl: b.desktopImageUrl ? resolveMediaUrl(b.desktopImageUrl) : null,
    tabletImageUrl: b.tabletImageUrl ? resolveMediaUrl(b.tabletImageUrl) : null,
    mobileImageUrl: b.mobileImageUrl ? resolveMediaUrl(b.mobileImageUrl) : null,
  }));
}
