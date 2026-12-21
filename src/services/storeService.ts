import type {
  Address,
  CartItem,
  CustomerOrder,
  CustomerProfile,
  StoreCategory,
  StoreCoupon,
  StoreProduct,
} from '../types/store';

export const DEMO_CATEGORIES: StoreCategory[] = [
  {
    id: 'boys',
    name: 'Boys',
    slug: 'boys',
    bg: 'bg-mint',
    icon: 'boys',
    image: '/images/dino-tshirt.jpg',
  },
  {
    id: 'girls',
    name: 'Girls',
    slug: 'girls',
    bg: 'bg-[#FFE4D4]',
    icon: 'girls',
    image: '/images/frill-dress.jpg',
  },
  {
    id: 'baby',
    name: 'Baby & Newborn',
    slug: 'baby',
    bg: 'bg-mint',
    icon: 'baby',
    image: '/images/purple-hoodie.jpg',
  },
  {
    id: 'toys',
    name: 'Toys & Games',
    slug: 'toys',
    bg: 'bg-[#F1F3CD]',
    icon: 'toys',
    image: '/images/hero-kids.jpg',
  },
  {
    id: 'ethnic',
    name: 'Ethnic Wear',
    slug: 'ethnic',
    bg: 'bg-mint-strong',
    icon: 'ethnic',
    image: '/images/offers-clothes.jpg',
  },
  {
    id: 'accessories',
    name: 'Accessories',
    slug: 'accessories',
    bg: 'bg-[#E7F8EA]',
    icon: 'accessories',
    image: '/images/purple-hoodie.jpg',
  },
  {
    id: 'footwear',
    name: 'Footwear',
    slug: 'footwear',
    bg: 'bg-mint',
    icon: 'footwear',
    image: '/images/dino-tshirt.jpg',
  },
  {
    id: 'gear',
    name: 'Baby Gear',
    slug: 'gear',
    bg: 'bg-[#FFE4D4]',
    icon: 'gear',
    image: '/images/frill-dress.jpg',
  },
];

export const DEMO_PRODUCTS: StoreProduct[] = [
  {
    id: 'p1',
    sku: 'HK-BTS-102',
    name: 'Dino Print T-Shirt (Boys)',
    brand: 'Hopkid Originals',
    category: 'boys',
    ageGroup: '3–4 Years',
    price: 419,
    originalPrice: 599,
    discountPercent: 30,
    discountLabel: '30% OFF',
    rating: 4.8,
    reviewCount: 142,
    images: ['/images/dino-tshirt.jpg', '/images/purple-hoodie.jpg'],
    sizes: ['1–2 Y', '3–4 Y', '5–6 Y', '7–8 Y'],
    colors: [
      { name: 'Mint Teal', hex: '#5EEAD4' },
      { name: 'Lavender', hex: '#C084FC' },
    ],
    inStock: true,
    isTrending: true,
    isNewArrival: true,
    isBestSeller: true,
    description:
      'Ultra-soft 100% combed cotton t-shirt with a playful dinosaur graphic print. Gentle on sensitive skin and breathable for all-day play.',
    material: '100% Organic Combed Cotton (180 GSM)',
    features: [
      'Breathable bio-washed cotton',
      'Tagless neck label for itch-free comfort',
      'Colorfast non-toxic water-based print',
      'Machine washable',
    ],
  },
  {
    id: 'p2',
    sku: 'HK-BHS-204',
    name: 'Hoodie Sweatshirt (Purple)',
    brand: 'Little Laugh',
    category: 'boys',
    ageGroup: '5–6 Years',
    price: 799,
    originalPrice: 1199,
    discountPercent: 33,
    discountLabel: '33% OFF',
    rating: 4.9,
    reviewCount: 98,
    images: ['/images/purple-hoodie.jpg', '/images/dino-tshirt.jpg'],
    sizes: ['1–2 Y', '3–4 Y', '5–6 Y', '7–8 Y'],
    colors: [
      { name: 'Royal Purple', hex: '#3BA38B' },
      { name: 'Sky Blue', hex: '#60A5FA' },
    ],
    inStock: true,
    isTrending: true,
    isBestSeller: true,
    description:
      'Cozy fleece-lined purple hoodie sweatshirt with embroidered cloud emblem and ribbed cuffs for chilly evenings.',
    material: '80% Cotton, 20% Brushed Fleece',
    features: [
      'Warm brushed fleece interior',
      'Embroidered cloud emblem',
      'Soft ribbed cuffs and hem',
      'Kangaroo front pocket',
    ],
  },
  {
    id: 'p3',
    sku: 'HK-GFD-098',
    name: 'Girls Frill Party Dress',
    brand: 'Hopkid Celebration',
    category: 'girls',
    ageGroup: '3–4 Years',
    price: 899,
    originalPrice: 1299,
    discountPercent: 31,
    discountLabel: '31% OFF',
    rating: 4.7,
    reviewCount: 116,
    images: ['/images/frill-dress.jpg', '/images/offers-clothes.jpg'],
    sizes: ['1–2 Y', '3–4 Y', '5–6 Y', '7–8 Y'],
    colors: [
      { name: 'Blush Pink', hex: '#F9A8D4' },
      { name: 'Pastel Lilac', hex: '#DDD6FE' },
    ],
    inStock: true,
    isTrending: true,
    isNewArrival: true,
    isBestSeller: true,
    description:
      'Pastel blush-pink layered tulle frill dress with a satin waist bow and soft cotton lining for effortless celebration comfort.',
    material: 'Soft Tulle Overlay with 100% Cotton Lining',
    features: [
      'Soft breathable cotton inner lining',
      'Layered tulle frill skirt',
      'Concealed back zip closure',
      'Detachable satin bow',
    ],
  },
  {
    id: 'p4',
    sku: 'HK-DJC-301',
    name: 'Denim Jacket Classic',
    brand: 'Hopkid Originals',
    category: 'boys',
    ageGroup: '7–8 Years',
    price: 1049,
    originalPrice: 1499,
    discountPercent: 30,
    discountLabel: '30% OFF',
    rating: 4.6,
    reviewCount: 64,
    images: ['/images/offers-clothes.jpg', '/images/purple-hoodie.jpg'],
    sizes: ['1–2 Y', '3–4 Y', '5–6 Y', '7–8 Y'],
    colors: [
      { name: 'Indigo Wash', hex: '#4F46E5' },
      { name: 'Lavender Tint', hex: '#A855F7' },
    ],
    inStock: true,
    isTrending: true,
    isNewArrival: true,
    description:
      'Stretchable washed denim jacket tailored for active kids with easy snap buttons and roomy pockets.',
    material: '98% Cotton Denim, 2% Elastane',
    features: [
      'Comfort stretch denim',
      'Easy kid-friendly snap buttons',
      'Two chest flap pockets',
      'Pre-washed for softness',
    ],
  },
  {
    id: 'p5',
    sku: 'HK-BRS-076',
    name: 'Baby Organic Romper Set',
    brand: 'TinyCloud',
    category: 'baby',
    ageGroup: '0–2 Years',
    price: 639,
    originalPrice: 899,
    discountPercent: 29,
    discountLabel: '29% OFF',
    rating: 4.9,
    reviewCount: 84,
    images: ['/images/purple-hoodie.jpg', '/images/frill-dress.jpg'],
    sizes: ['0–6 M', '6–12 M', '1–2 Y'],
    colors: [
      { name: 'Soft Lavender', hex: '#E9D5FF' },
      { name: 'Cream', hex: '#FEF3C7' },
    ],
    inStock: true,
    isNewArrival: true,
    isBestSeller: true,
    description:
      'Gentle organic cotton romper set with snap gusset for quick diaper changes and cozy playtime.',
    material: '100% GOTS Certified Organic Cotton',
    features: [
      'Nickel-free snap closures',
      'Hypoallergenic fabric',
      'Expandable lap neckline',
    ],
  },
  {
    id: 'p6',
    sku: 'HK-TOY-410',
    name: 'Wooden Rainbow Stacker Toy',
    brand: 'PlayNest',
    category: 'toys',
    ageGroup: '2–5 Years',
    price: 549,
    originalPrice: 799,
    discountPercent: 31,
    discountLabel: '31% OFF',
    rating: 4.8,
    reviewCount: 53,
    images: ['/images/hero-kids.jpg'],
    sizes: ['One Size'],
    colors: [{ name: 'Pastel Multi', hex: '#C084FC' }],
    inStock: true,
    isNewArrival: true,
    description:
      'Montessori-inspired smooth beechwood rainbow stacker painted with child-safe water-based pastel colors.',
    material: 'Natural Beechwood, Non-Toxic Paint',
    features: [
      'Rounded splinter-free edges',
      'Develops fine motor skills',
      'EN-71 safety certified',
    ],
  },
  {
    id: 'p7',
    sku: 'HK-ETH-512',
    name: 'Festive Lavender Kurta Set',
    brand: 'Hopkid Celebration',
    category: 'ethnic',
    ageGroup: '5–6 Years',
    price: 1199,
    originalPrice: 1699,
    discountPercent: 29,
    discountLabel: '29% OFF',
    rating: 4.9,
    reviewCount: 71,
    images: ['/images/offers-clothes.jpg'],
    sizes: ['1–2 Y', '3–4 Y', '5–6 Y', '7–8 Y'],
    colors: [{ name: 'Festive Purple', hex: '#3BA38B' }],
    inStock: true,
    isTrending: true,
    description:
      'Soft silk-blend festive kurta with comfortable elasticated pyjama for weddings and family celebrations.',
    material: 'Cotton-Silk Blend with Soft Lining',
    features: [
      'Breathable cotton inner lining',
      'Delicate zari collar detail',
      'Elasticated waistband',
    ],
  },
  {
    id: 'p8',
    sku: 'HK-ACC-602',
    name: 'Pastel Crown Hairband & Clips',
    brand: 'Little Laugh',
    category: 'accessories',
    ageGroup: '3–8 Years',
    price: 299,
    originalPrice: 449,
    discountPercent: 33,
    discountLabel: '33% OFF',
    rating: 4.7,
    reviewCount: 45,
    images: ['/images/frill-dress.jpg'],
    sizes: ['Free Size'],
    colors: [{ name: 'Lavender Pink', hex: '#F472B6' }],
    inStock: true,
    description:
      'Cushioned velvet crown hairband paired with 4 matching pastel snap clips.',
    material: 'Soft Velvet & Satin Ribbon',
    features: ['Gentle non-slip grip', 'Lightweight cushioned band'],
  },
];

export const DEMO_COUPONS: StoreCoupon[] = [
  {
    code: 'WELCOME10',
    title: 'Welcome Offer',
    description: 'Get 10% OFF on your first Hopkid order',
    discountPercent: 10,
    maxDiscount: 300,
    minOrderAmount: 499,
    expiryDate: 'Valid till Dec 31, 2026',
  },
  {
    code: 'HOPKID20',
    title: 'Celebration Mega Deal',
    description: 'Flat 20% OFF on orders above ₹1,999',
    discountPercent: 20,
    maxDiscount: 600,
    minOrderAmount: 1999,
    expiryDate: 'Valid till Dec 15, 2026',
  },
  {
    code: 'FASHION30',
    title: 'Kids Fashion Special',
    description: 'Get 30% OFF on selected styles above ₹1,299',
    discountPercent: 30,
    maxDiscount: 800,
    minOrderAmount: 1299,
    expiryDate: 'Valid till Nov 30, 2026',
  },
];

export const DEMO_ADDRESSES: Address[] = [
  {
    id: 'addr-1',
    label: 'Home',
    name: 'Priya Sharma',
    phone: '+91 98765 43210',
    line: 'Flat 402, Blossom Heights, Baner Road',
    city: 'Pune, Maharashtra',
    pincode: '411045',
    isDefault: true,
  },
  {
    id: 'addr-2',
    label: 'Parents Home',
    name: 'Priya Sharma',
    phone: '+91 98220 11223',
    line: '14, Rose Villa, Koregaon Park',
    city: 'Pune, Maharashtra',
    pincode: '411001',
  },
];

export const DEMO_ORDERS: CustomerOrder[] = [
  {
    id: '#HPK2469',
    date: 'Nov 24, 2026',
    amount: 838,
    status: 'Shipped',
    paymentMethod: 'UPI',
    deliveryAddress: 'Flat 402, Blossom Heights, Baner Road, Pune - 411045',
    items: [
      {
        product: DEMO_PRODUCTS[0],
        size: '3–4 Y',
        color: 'Mint Teal',
        quantity: 2,
      },
    ],
    timeline: [
      { title: 'Order Placed', date: 'Nov 24, 2026', time: '10:15 AM', completed: true, current: false },
      { title: 'Processing', date: 'Nov 24, 2026', time: '02:30 PM', completed: true, current: false },
      { title: 'Shipped', date: 'Nov 25, 2026', time: '09:45 AM', completed: true, current: true },
      { title: 'Out for Delivery', date: 'Expected Nov 27', time: '--', completed: false, current: false },
      { title: 'Delivered', date: 'Expected Nov 27', time: '--', completed: false, current: false },
    ],
  },
  {
    id: '#HPK2418',
    date: 'Nov 19, 2026',
    amount: 899,
    status: 'Delivered',
    paymentMethod: 'Credit Card',
    deliveryAddress: 'Flat 402, Blossom Heights, Baner Road, Pune - 411045',
    items: [
      {
        product: DEMO_PRODUCTS[2],
        size: '3–4 Y',
        color: 'Blush Pink',
        quantity: 1,
      },
    ],
    timeline: [
      { title: 'Order Placed', date: 'Nov 19, 2026', time: '11:00 AM', completed: true, current: false },
      { title: 'Processing', date: 'Nov 19, 2026', time: '03:20 PM', completed: true, current: false },
      { title: 'Shipped', date: 'Nov 20, 2026', time: '08:15 AM', completed: true, current: false },
      { title: 'Out for Delivery', date: 'Nov 21, 2026', time: '09:30 AM', completed: true, current: false },
      { title: 'Delivered', date: 'Nov 21, 2026', time: '01:45 PM', completed: true, current: true },
    ],
  },
];

export const DEMO_PROFILE: CustomerProfile = {
  name: 'Priya Sharma',
  email: 'priya.sharma@hopkid.in',
  phone: '+91 98765 43210',
};

import { API_BASE, apiRequest, resolveMediaUrl } from './apiClient';

function mapStorefrontProduct(p: any): StoreProduct {
  const rawImages = Array.isArray(p.images) && p.images.length ? p.images : ['/images/hero-kids.jpg'];
  const images = rawImages.map((img: string) => resolveMediaUrl(img));
  const price = Number(p.basePrice || p.variants?.[0]?.sellingPrice || 0);
  const originalPrice = Number(p.mrp || p.variants?.[0]?.mrp || price);
  const discountPercent = originalPrice > price ? Math.round(((originalPrice - price) / originalPrice) * 100) : 0;
  const stockCount =
    typeof p.stockCount === 'number'
      ? p.stockCount
      : (p.variants || []).reduce(
          (sum: number, v: any) =>
            sum +
            (typeof v.stockQty === 'number'
              ? v.stockQty
              : (v.inventory || []).reduce((s: number, i: any) => s + Number(i.quantityOnHand || 0), 0)),
          0
        );
  const sizes = Array.from(new Set((p.variants || []).map((v: any) => v.size).filter(Boolean))) as string[];
  const colors = Array.from(new Set((p.variants || []).map((v: any) => v.color).filter(Boolean))).map((c: any) => ({
    name: String(c),
    hex: '#3BA38B',
  }));
  return {
    id: p.id,
    sku: p.variants?.[0]?.sku || p.slug || p.id,
    name: p.name,
    brand: p.brand?.name || 'Hopkid',
    category: p.category?.slug || p.category?.name || 'Kids',
    ageGroup: p.variants?.[0]?.ageGroup || '2-10 Y',
    price,
    originalPrice,
    discountPercent,
    discountLabel: discountPercent > 0 ? `${discountPercent}% OFF` : '',
    rating: Number(p.averageRating || 4.8),
    reviewCount: Number(p.approvedReviewCount || 0),
    images,
    sizes: sizes.length > 0 ? sizes : ['Standard'],
    colors: colors.length > 0 ? colors : [{ name: 'Default', hex: '#3BA38B' }],
    inStock: p.inStock !== undefined ? Boolean(p.inStock) : stockCount > 0 || (p.variants || []).length > 0,
    isTrending: Boolean(p.isFeatured),
    isNewArrival: Boolean(p.isNewArrival),
    isBestSeller: Boolean(p.isBestSeller),
    description: p.description || p.shortDescription || '',
    material: '100% Cotton',
    features: Array.isArray(p.tags) ? p.tags : [],
    defaultVariantId: p.variants?.[0]?.id,
    variants: (p.variants || []).map((v: any) => ({
      id: v.id,
      sku: v.sku,
      size: v.size,
      color: v.color,
      sellingPrice: Number(v.sellingPrice || price),
      mrp: Number(v.mrp || originalPrice),
    })),
  };
}

export interface StoreProductQuery {
  page?: number;
  limit?: number;
  search?: string;
  category?: string;
  categoryId?: string;
  brandId?: string;
  sortBy?: string;
  sortOrder?: string;
  minPrice?: number;
  maxPrice?: number;
  availability?: string;
  featured?: boolean;
  bestSeller?: boolean;
  newArrival?: boolean;
}

export async function fetchStoreProductsPaginated(params: StoreProductQuery = {}): Promise<{
  items: StoreProduct[];
  meta: { total: number; page: number; limit: number; totalPages: number };
}> {
  try {
    const sp = new URLSearchParams();
    if (params.page) sp.set('page', String(params.page));
    if (params.limit) sp.set('limit', String(params.limit));
    if (params.search) sp.set('search', params.search);
    if (params.categoryId || params.category) sp.set('categoryId', String(params.categoryId || params.category));
    if (params.brandId) sp.set('brandId', params.brandId);
    if (params.sortBy) sp.set('sortBy', params.sortBy);
    if (params.sortOrder) sp.set('sortOrder', params.sortOrder);
    if (params.minPrice !== undefined) sp.set('minPrice', String(params.minPrice));
    if (params.maxPrice !== undefined) sp.set('maxPrice', String(params.maxPrice));
    if (params.availability) sp.set('availability', params.availability);
    if (params.featured) sp.set('featured', 'true');
    if (params.bestSeller) sp.set('bestSeller', 'true');
    if (params.newArrival) sp.set('newArrival', 'true');
    const qs = sp.toString() ? `?${sp.toString()}` : '';
    const json = await apiRequest<any>(`/storefront/products${qs}`);
    const rows = Array.isArray(json?.data) ? json.data : [];
    const meta = json?.meta || { total: rows.length, page: params.page || 1, limit: params.limit || 20, totalPages: 1 };
    return {
      items: rows.map(mapStorefrontProduct),
      meta,
    };
  } catch {
    return {
      items: DEMO_PRODUCTS,
      meta: { total: DEMO_PRODUCTS.length, page: 1, limit: 20, totalPages: 1 },
    };
  }
}

export async function fetchStoreProducts(params: StoreProductQuery = {}): Promise<StoreProduct[]> {
  const res = await fetchStoreProductsPaginated(params);
  return res.items;
}

export async function fetchStoreProductBySlug(idOrSlug: string): Promise<{
  product: StoreProduct;
  relatedProducts: StoreProduct[];
}> {
  const json = await apiRequest<any>(`/storefront/products/${encodeURIComponent(idOrSlug)}`);
  const raw = json?.data;
  return {
    product: mapStorefrontProduct(raw),
    relatedProducts: Array.isArray(raw?.relatedProducts)
      ? raw.relatedProducts.map(mapStorefrontProduct)
      : [],
  };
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

export async function fetchStoreBrands(): Promise<StoreBrand[]> {
  try {
    const json = await apiRequest<any>('/storefront/brands');
    const rows = Array.isArray(json?.data) ? json.data : [];
    return rows.map((b: any) => ({
      id: b.id,
      name: b.name,
      slug: b.slug,
      logoUrl: b.logoUrl ? resolveMediaUrl(b.logoUrl) : undefined,
      bannerUrl: b.bannerUrl ? resolveMediaUrl(b.bannerUrl) : undefined,
      description: b.description,
      isFeatured: Boolean(b.isFeatured),
      productCount: Number(b.productCount || 0),
    }));
  } catch {
    return [];
  }
}

export async function fetchStorefrontHome() {
  const json = await apiRequest<any>('/storefront/home');
  const d = json?.data || {};
  return {
    categories: (d.categories || []).map((c: any) => ({
      id: c.id,
      name: c.name,
      slug: c.slug,
      bg: 'bg-[#EBF7F4]',
      icon: 'boys' as const,
      image: c.imageUrl ? resolveMediaUrl(c.imageUrl) : undefined,
    })),
    brands: (d.brands || []).map((b: any) => ({
      ...b,
      logoUrl: b.logoUrl ? resolveMediaUrl(b.logoUrl) : undefined,
    })),
    featuredProducts: (d.featuredProducts || []).map(mapStorefrontProduct),
    newArrivals: (d.newArrivals || []).map(mapStorefrontProduct),
    bestSellers: (d.bestSellers || []).map(mapStorefrontProduct),
  };
}

export async function fetchStorefrontBanners(placement?: string) {
  try {
    const qs = placement ? `?channel=WEBSITE&placement=${encodeURIComponent(placement)}` : '?channel=WEBSITE';
    const json = await apiRequest<any>(`/storefront/banners${qs}`);
    return (json?.data || []).map((b: any) => ({
      ...b,
      resolvedImageUrl: resolveMediaUrl(b.resolvedImageUrl || b.desktopImageUrl || b.imageUrl),
    }));
  } catch {
    return [];
  }
}

export async function fetchActiveCampaigns() {
  try {
    const json = await apiRequest<any>('/marketing/campaigns/active?platform=WEBSITE');
    return json?.data || [];
  } catch {
    return [];
  }
}

export async function validateStoreCoupon(payload: {
  code: string;
  cartSubtotal: number;
  cartItems: Array<{ productId: string; quantity: number; unitPrice: number; lineSubtotal: number }>;
}) {
  const json = await apiRequest<any>('/ecommerce/coupons/validate', {
    method: 'POST',
    body: JSON.stringify({ ...payload, channel: 'ECOM_WEB' }),
  });
  return json?.data;
}

export async function loginWebCustomer(identifier: string, password: string) {
  const json = await apiRequest<any>('/auth/login', {
    method: 'POST',
    body: JSON.stringify({ identifier, password, deviceName: 'Hopkid Web Storefront' }),
  });
  return json?.data;
}

export async function registerWebCustomer(payload: {
  fullName: string;
  email: string;
  phone?: string;
  password: string;
}) {
  const json = await apiRequest<any>('/auth/register', {
    method: 'POST',
    body: JSON.stringify({ ...payload, deviceName: 'Hopkid Web Storefront' }),
  });
  return json?.data;
}

export async function fetchMyProfile(): Promise<CustomerProfile & { id?: string; loyaltyPoints?: number; profileImage?: string | null; dateOfBirth?: string | null }> {
  const json = await apiRequest<any>('/customers/profile');
  const p = json?.data;
  return {
    id: p?.id,
    name: p?.fullName || 'Customer',
    email: p?.email || '',
    phone: p?.phone || '',
    loyaltyPoints: Number(p?.loyaltyPoints || 0),
    profileImage: p?.profileImage || null,
    dateOfBirth: p?.dateOfBirth || null,
  };
}

export async function updateMyProfile(payload: {
  fullName?: string;
  email?: string;
  phone?: string;
  profileImage?: string | null;
  dateOfBirth?: string | null;
}) {
  const json = await apiRequest<any>('/customers/profile', {
    method: 'PATCH',
    body: JSON.stringify(payload),
  });
  return json?.data;
}

export async function fetchMyLoyalty(): Promise<{ loyaltyPoints: number; transactions: any[] }> {
  const json = await apiRequest<any>('/customers/me/loyalty');
  return json?.data || { loyaltyPoints: 0, transactions: [] };
}

function mapServerCartItems(cartData: any): CartItem[] {
  const items = cartData?.items || [];
  return items.map((ci: any) => {
    const v = ci.variant || {};
    const p = v.product || {};
    const imgs = Array.isArray(p.images) && p.images.length > 0
      ? p.images.map((u: string) => resolveMediaUrl(u))
      : ['/images/dino-tshirt.jpg'];
    return {
      id: ci.id,
      variantId: ci.variantId,
      product: {
        ...DEMO_PRODUCTS[0],
        id: p.id || ci.variantId,
        sku: v.sku || p.id || '',
        name: p.name || v.title || 'Hopkid Product',
        price: Number(v.sellingPrice || 0),
        originalPrice: Number(v.mrp || v.sellingPrice || 0),
        images: imgs,
        defaultVariantId: ci.variantId,
      },
      size: v.size || v.title || 'Standard',
      color: v.color || 'Default',
      quantity: Number(ci.quantity || 1),
    };
  });
}

export async function fetchMyCart(): Promise<CartItem[]> {
  const json = await apiRequest<any>('/cart');
  return mapServerCartItems(json?.data);
}

export async function mergeServerCart(items: Array<{ variantId: string; quantity: number }>): Promise<CartItem[]> {
  const json = await apiRequest<any>('/cart/merge', {
    method: 'POST',
    body: JSON.stringify({ items }),
  });
  return mapServerCartItems(json?.data);
}

export async function addServerCartItem(variantId: string, quantity = 1): Promise<CartItem[]> {
  const json = await apiRequest<any>('/cart/items', {
    method: 'POST',
    body: JSON.stringify({ variantId, quantity }),
  });
  return mapServerCartItems(json?.data);
}

export async function updateServerCartItem(itemId: string, quantity: number): Promise<CartItem[]> {
  const json = await apiRequest<any>(`/cart/items/${itemId}`, {
    method: 'PATCH',
    body: JSON.stringify({ quantity }),
  });
  return mapServerCartItems(json?.data);
}

export async function removeServerCartItem(itemId: string): Promise<CartItem[]> {
  const json = await apiRequest<any>(`/cart/items/${itemId}`, {
    method: 'DELETE',
  });
  return mapServerCartItems(json?.data);
}

export async function clearServerCart(): Promise<void> {
  await apiRequest('/cart', { method: 'DELETE' });
}

export async function fetchMyWishlist(): Promise<string[]> {
  const json = await apiRequest<any>('/wishlist');
  return (json?.data || []).map((w: any) => w.productId).filter(Boolean);
}

export async function mergeServerWishlist(productIds: string[]): Promise<string[]> {
  const json = await apiRequest<any>('/wishlist/merge', {
    method: 'POST',
    body: JSON.stringify({ productIds }),
  });
  return (json?.data || []).map((w: any) => w.productId).filter(Boolean);
}

export async function addServerWishlistItem(productId: string): Promise<void> {
  await apiRequest(`/wishlist/${productId}`, { method: 'POST' });
}

export async function removeServerWishlistItem(productId: string): Promise<void> {
  await apiRequest(`/wishlist/${productId}`, { method: 'DELETE' });
}

export async function logoutWebCustomer(refreshToken: string | null) {
  if (!refreshToken) return;
  await apiRequest('/auth/logout', {
    method: 'POST',
    body: JSON.stringify({ refreshToken }),
  }).catch(() => {});
}

const mapServerAddress = (a: any): Address => ({
  id: String(a.id),
  label: a.addressType || a.label || 'Home',
  name: a.fullName || a.recipientName || 'Customer',
  phone: a.mobileNumber || a.phone || '',
  alternatePhone: a.alternateMobileNumber || '',
  houseNumber: a.houseNumber || a.line1 || '',
  streetAddress: a.streetAddress || a.line2 || '',
  landmark: a.landmark || '',
  line: [a.houseNumber || a.line1, a.streetAddress || a.line2].filter(Boolean).join(', '),
  city: a.city || '',
  state: a.state || '',
  pincode: a.pincode || a.postalCode || '',
  addressType: (['Home', 'Work', 'Other'].includes(a.addressType || a.label)
    ? a.addressType || a.label
    : 'Home') as 'Home' | 'Work' | 'Other',
  isDefault: Boolean(a.isDefault),
});

export async function fetchMyAddresses(): Promise<Address[]> {
  const json = await apiRequest<any>('/customers/addresses');
  return (json?.data || []).map(mapServerAddress);
}

export async function createMyAddress(address: Omit<Address, 'id'>): Promise<Address> {
  const json = await apiRequest<any>('/customers/addresses', {
    method: 'POST',
    body: JSON.stringify({
      fullName: address.name,
      mobileNumber: address.phone,
      alternateMobileNumber: address.alternatePhone || null,
      pincode: address.pincode,
      houseNumber: address.houseNumber || address.line,
      streetAddress: address.streetAddress || '',
      landmark: address.landmark || null,
      city: address.city,
      state: address.state || '',
      addressType: address.addressType || address.label || 'Home',
      isDefault: Boolean(address.isDefault),
    }),
  });
  return mapServerAddress(json?.data);
}

export async function updateMyAddress(
  id: string,
  address: Partial<Omit<Address, 'id'>>
): Promise<Address> {
  const json = await apiRequest<any>(`/customers/addresses/${id}`, {
    method: 'PATCH',
    body: JSON.stringify({
      fullName: address.name,
      mobileNumber: address.phone,
      alternateMobileNumber: address.alternatePhone || null,
      pincode: address.pincode,
      houseNumber: address.houseNumber || address.line,
      streetAddress: address.streetAddress || '',
      landmark: address.landmark || null,
      city: address.city,
      state: address.state || '',
      addressType: address.addressType || address.label || 'Home',
      isDefault: address.isDefault,
    }),
  });
  return mapServerAddress(json?.data);
}

export async function deleteMyAddress(id: string): Promise<void> {
  await apiRequest(`/customers/addresses/${id}`, { method: 'DELETE' });
}

export async function setDefaultMyAddress(id: string): Promise<Address> {
  const json = await apiRequest<any>(`/customers/addresses/${id}/default`, { method: 'PATCH' });
  return mapServerAddress(json?.data);
}

export async function fetchMyOrders(): Promise<CustomerOrder[]> {
  const json = await apiRequest<any>('/orders');
  const rows = json?.data || [];
  return rows.map((o: any) => ({
    id: o.orderNumber || o.id,
    date: new Date(o.createdAt).toLocaleDateString('en-IN', { month: 'short', day: 'numeric', year: 'numeric' }),
    amount: Number(o.grandTotal || 0),
    status: o.status === 'DELIVERED' ? 'Delivered' : o.status === 'SHIPPED' ? 'Shipped' : o.status === 'CANCELLED' ? 'Cancelled' : 'Processing',
    paymentMethod: o.payments?.[0]?.method || 'Online',
    deliveryAddress: o.shippingAddress?.line1 || 'Saved Address',
    items: (o.items || []).map((it: any) => ({
      variantId: it.variantId,
      product: { ...DEMO_PRODUCTS[0], id: it.variant?.productId || it.id, name: it.productName, price: Number(it.unitPrice || 0), sku: it.sku },
      size: it.variant?.size || 'Standard',
      color: it.variant?.color || 'Default',
      quantity: Number(it.quantity || 1),
    })),
    timeline: [
      { title: 'Order Placed', date: new Date(o.createdAt).toLocaleDateString('en-IN'), time: new Date(o.createdAt).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }), completed: true, current: o.status === 'PENDING' },
      { title: o.status, date: new Date(o.updatedAt || o.createdAt).toLocaleDateString('en-IN'), time: '', completed: true, current: o.status !== 'PENDING' },
    ],
  }));
}

export async function createWebOrder(payload: {
  items: Array<{ variantId: string; quantity: number }>;
  shippingAddress: Record<string, any>;
  paymentMethod: string;
  couponCode?: string;
  idempotencyKey: string;
}) {
  const json = await apiRequest<any>('/orders', {
    method: 'POST',
    body: JSON.stringify({ ...payload, channel: 'ECOM_WEB' }),
  });
  return json?.data;
}

export async function fetchStoreCategories(): Promise<StoreCategory[]> {
  try {
    const json = await apiRequest<any>('/storefront/categories');
    const rows = Array.isArray(json?.data) ? json.data : Array.isArray(json) ? json : [];
    return rows.map((c: any) => ({
      id: c.id,
      name: c.name,
      slug: c.slug,
      bg: 'bg-mint',
      icon: 'boys' as const,
      image: c.imageUrl ? resolveMediaUrl(c.imageUrl) : undefined,
    }));
  } catch {
    return DEMO_CATEGORIES;
  }
}

export async function fetchStoreCoupons(): Promise<StoreCoupon[]> {
  try {
    const json = await apiRequest<any>('/ecommerce/coupons');
    const rows = Array.isArray(json?.data) ? json.data : Array.isArray(json) ? json : [];
    if (rows.length > 0) {
      return rows.map((o: any) => ({
        code: o.code || o.name,
        title: o.name,
        description: `${o.type} · Min ₹${o.minOrderAmount || 0}`,
        discountPercent: o.type === 'PERCENTAGE' ? Number(o.discountValue || 0) : 0,
        maxDiscount: Number(o.maxDiscountAmount || o.discountValue || 0),
        minOrderAmount: Number(o.minOrderAmount || 0),
        expiryDate: o.endsAt ? new Date(o.endsAt).toLocaleDateString('en-IN') : '',
      }));
    }
  } catch {
    // fallback to demo if backend offline
  }
  return DEMO_COUPONS;
}

const HOPKID_COUPON_API_BASE =
  (import.meta.env.VITE_QUICKBOOM_API_URL as string | undefined) ||
  API_BASE;

export interface VerifiedHopKidGiftCoupon {
  valid: boolean;
  publicId: string;
  code: string;
  name: string;
  benefitAmount: number;
  currency: string;
  recipientName?: string;
  expiryDate: string;
  status: string;
}

export async function verifyHopKidGiftCoupon(payload: {
  code?: string;
  token?: string;
  guardianMobile?: string;
}): Promise<VerifiedHopKidGiftCoupon> {
  const res = await fetch(`${HOPKID_COUPON_API_BASE}/hopkid/coupons/verify`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  const body = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(body?.message || 'Unable to verify HopKid gift coupon.');
  }
  return (body?.data || body) as VerifiedHopKidGiftCoupon;
}

export async function redeemHopKidGiftCoupon(payload: {
  code: string;
  orderId: string;
  orderSubtotal: number;
  orderConfirmed: boolean;
}): Promise<{
  redeemed: boolean;
  publicId: string;
  code: string;
  orderId: string;
  discountApplied: number;
  redemptionRef: string;
  status: string;
}> {
  const res = await fetch(`${HOPKID_COUPON_API_BASE}/hopkid/coupons/redeem/shopping`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  const body = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(body?.message || 'Unable to redeem HopKid gift coupon.');
  }
  return body?.data || body;
}

export async function requestHopKidCashRewardFromSite(payload: {
  code?: string;
  token?: string;
  guardianMobile: string;
  notes?: string;
}) {
  const res = await fetch(`${HOPKID_COUPON_API_BASE}/hopkid/coupons/cash-reward/request`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  const body = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(body?.message || 'Unable to submit cash reward request.');
  }
  return body?.data || body;
}
