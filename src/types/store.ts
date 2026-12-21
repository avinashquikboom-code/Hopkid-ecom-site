import type { HopkidWebIconName } from '../components/HopkidIcon';

export interface StoreCategory {
  id: string;
  name: string;
  slug: string;
  bg: string;
  icon: HopkidWebIconName;
  image: string;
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

export interface StoreCoupon {
  code: string;
  title: string;
  description: string;
  discountPercent: number;
  maxDiscount: number;
  minOrderAmount: number;
  expiryDate: string;
  isGiftCoupon?: boolean;
  giftPublicId?: string;
  fixedBenefitAmount?: number;
}

export interface CartItem {
  id?: string;
  variantId?: string;
  product: StoreProduct;
  size: string;
  color: string;
  quantity: number;
}

export interface Address {
  id: string;
  label: string;
  name: string;
  phone: string;
  alternatePhone?: string;
  line: string;
  houseNumber?: string;
  streetAddress?: string;
  landmark?: string;
  city: string;
  state?: string;
  pincode: string;
  addressType?: 'Home' | 'Work' | 'Other';
  isDefault?: boolean;
}

export type OrderStatus = 'Processing' | 'Shipped' | 'Delivered' | 'Cancelled';

export interface TrackingStep {
  title: string;
  date: string;
  time: string;
  completed: boolean;
  current: boolean;
}

export interface CustomerOrder {
  id: string;
  date: string;
  amount: number;
  status: OrderStatus;
  paymentMethod: string;
  deliveryAddress: string;
  items: CartItem[];
  timeline: TrackingStep[];
}

export interface CustomerProfile {
  name: string;
  email: string;
  phone: string;
}
