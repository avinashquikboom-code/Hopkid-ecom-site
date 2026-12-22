import type { HopkidWebIconName } from '@/components/ui/HopkidIcon';
import { PLACEHOLDER_IMAGE, resolveMediaUrl } from '@/lib/media';
import type { ApiBrand, ApiCategory, ApiProduct } from './schemas';
import type { StoreBrand, StoreCategory, StoreProduct } from './types';

const DEFAULT_SWATCH = '#3BA38B';

const unique = (values: Array<string | null | undefined>): string[] =>
  Array.from(new Set(values.filter((v): v is string => Boolean(v))));

export function mapProduct(p: ApiProduct): StoreProduct {
  const first = p.variants[0];
  const price = p.basePrice || first?.sellingPrice || 0;
  const originalPrice = p.mrp || first?.mrp || price;
  const discountPercent =
    originalPrice > price ? Math.round(((originalPrice - price) / originalPrice) * 100) : 0;
  const sizes = unique(p.variants.map((v) => v.size));
  const colors = unique(p.variants.map((v) => v.color));

  return {
    id: p.id,
    sku: first?.sku || p.slug || p.id,
    name: p.name,
    brand: p.brand?.name || 'Hopkid',
    category: p.category?.slug || p.category?.name || 'kids',
    ageGroup: first?.ageGroup || '',
    price,
    originalPrice,
    discountPercent,
    discountLabel: discountPercent > 0 ? `${discountPercent}% OFF` : '',
    rating: p.averageRating,
    reviewCount: p.approvedReviewCount,
    images: p.images?.length ? p.images.map(resolveMediaUrl) : [PLACEHOLDER_IMAGE],
    sizes: sizes.length ? sizes : ['Standard'],
    colors: (colors.length ? colors : ['Default']).map((name) => ({ name, hex: DEFAULT_SWATCH })),
    inStock: p.inStock ?? p.variants.some((v) => v.stockQty == null || v.stockQty > 0),
    isTrending: p.isFeatured,
    isNewArrival: p.isNewArrival,
    isBestSeller: p.isBestSeller,
    description: p.description || p.shortDescription,
    material: p.material,
    features: p.tags ?? [],
    defaultVariantId: first?.id,
    variants: p.variants.map((v) => ({
      id: v.id,
      sku: v.sku,
      size: v.size ?? undefined,
      color: v.color ?? undefined,
      sellingPrice: v.sellingPrice || price,
      mrp: v.mrp || originalPrice,
    })),
  };
}

/** Cart and order lines carry only part of a product. This fills in the rest. */
export function partialProduct(
  known: Partial<StoreProduct> & Pick<StoreProduct, 'id' | 'name' | 'price'>
): StoreProduct {
  return {
    sku: '',
    brand: 'Hopkid',
    category: '',
    ageGroup: '',
    originalPrice: known.price,
    discountPercent: 0,
    discountLabel: '',
    rating: 0,
    reviewCount: 0,
    images: [PLACEHOLDER_IMAGE],
    sizes: ['Standard'],
    colors: [{ name: 'Default', hex: DEFAULT_SWATCH }],
    inStock: true,
    description: '',
    material: '',
    features: [],
    ...known,
  };
}

/** The variant for a size and color, or the closest match on size alone. */
export function findVariantId(
  product: StoreProduct,
  size: string,
  color: string
): string | undefined {
  const bySize = (product.variants ?? []).filter((v) => !v.size || v.size === size);
  return (
    bySize.find((v) => !v.color || v.color === color)?.id ??
    bySize[0]?.id ??
    product.defaultVariantId
  );
}

const CATEGORY_STYLES: Record<string, { icon: HopkidWebIconName; bg: string }> = {
  boys: { icon: 'boys', bg: 'bg-mint' },
  girls: { icon: 'girls', bg: 'bg-[#FFE4D4]' },
  baby: { icon: 'baby', bg: 'bg-mint' },
  toys: { icon: 'toys', bg: 'bg-[#F1F3CD]' },
  ethnic: { icon: 'ethnic', bg: 'bg-mint-strong' },
  accessories: { icon: 'accessories', bg: 'bg-[#E7F8EA]' },
  footwear: { icon: 'footwear', bg: 'bg-mint' },
  gear: { icon: 'gear', bg: 'bg-[#FFE4D4]' },
};

export function mapCategory(c: ApiCategory): StoreCategory {
  const slug = c.slug.toLowerCase();
  const key = Object.keys(CATEGORY_STYLES).find((k) => slug.split('-').includes(k));
  return {
    id: c.id,
    name: c.name,
    slug: c.slug,
    ...(key ? CATEGORY_STYLES[key] : { icon: 'category' as const, bg: 'bg-mint' }),
    image: c.imageUrl ? resolveMediaUrl(c.imageUrl) : undefined,
  };
}

export const mapBrand = (b: ApiBrand): StoreBrand => ({
  id: b.id,
  name: b.name,
  slug: b.slug,
  logoUrl: b.logoUrl ? resolveMediaUrl(b.logoUrl) : undefined,
  bannerUrl: b.bannerUrl ? resolveMediaUrl(b.bannerUrl) : undefined,
  description: b.description ?? undefined,
  isFeatured: b.isFeatured,
  productCount: b.productCount,
});
