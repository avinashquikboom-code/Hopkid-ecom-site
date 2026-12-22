import type { HopkidWebIconName } from '@/components/ui/HopkidIcon';

export interface StoreCategory {
  id: string;
  name: string;
  slug: string;
  bg: string;
  icon: HopkidWebIconName;
  image?: string;
}

export interface StoreProduct {
  id: string;
  sku: string;
  name: string;
  brand: string;
  category: string;
  ageGroup: string;
  price: number;
  originalPrice: number;
  discountPercent: number;
  discountLabel: string;
  rating: number;
  /** 0 when the product has no reviews yet. */
  reviewCount: number;
  images: string[];
  sizes: string[];
  colors: { name: string; hex: string }[];
  inStock: boolean;
  isTrending?: boolean;
  isNewArrival?: boolean;
  isBestSeller?: boolean;
  description: string;
  material: string;
  features: string[];
  defaultVariantId?: string;
  variants?: Array<{
    id: string;
    sku: string;
    size?: string;
    color?: string;
    sellingPrice: number;
    mrp: number;
  }>;
}

export interface StoreBrand {
  id: string;
  name: string;
  slug: string;
  logoUrl?: string;
  bannerUrl?: string;
  description?: string;
  isFeatured?: boolean;
  productCount?: number;
}

export interface StoreProductQuery {
  page?: number;
  limit?: number;
  search?: string;
  categoryId?: string;
  brandId?: string;
  sortBy?: string;
  minPrice?: number;
  maxPrice?: number;
  availability?: string;
  featured?: boolean;
  bestSeller?: boolean;
  newArrival?: boolean;
}
