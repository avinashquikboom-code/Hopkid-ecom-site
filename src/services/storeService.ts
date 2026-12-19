import type {
  Address,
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
    bg: 'bg-[#EBF7F4]',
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
    bg: 'bg-[#EBF7F4]',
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
    bg: 'bg-[#D7EFE9]',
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
    bg: 'bg-[#EBF7F4]',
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

const API_BASE =
  (import.meta.env.VITE_API_URL as string | undefined)?.replace(/\/$/, '') ||
  'http://localhost:4000/api/v1';

export async function fetchStoreProducts(): Promise<StoreProduct[]> {
  try {
    const res = await fetch(`${API_BASE}/products`);
    if (res.ok) {
      const json = await res.json();
      const rows = Array.isArray(json?.data) ? json.data : Array.isArray(json) ? json : [];
      if (rows.length > 0) {
        return rows.map((p: any) => {
          const images = Array.isArray(p.images) && p.images.length ? p.images : ['/images/hero-kids.jpg'];
          const price = Number(p.basePrice || p.variants?.[0]?.sellingPrice || 0);
          const originalPrice = Number(p.mrp || p.variants?.[0]?.mrp || price);
          const discountPercent = originalPrice > price ? Math.round(((originalPrice - price) / originalPrice) * 100) : 0;
          const stockCount = (p.variants || []).reduce(
            (sum: number, v: any) =>
              sum + (v.inventory || []).reduce((s: number, i: any) => s + Number(i.quantityOnHand || 0), 0),
            0
          );
          return {
            id: p.id,
            sku: p.variants?.[0]?.sku || p.slug,
            name: p.name,
            brand: p.brand?.name || 'Hopkid',
            category: p.category?.name || 'Kids',
            ageGroup: p.variants?.[0]?.ageGroup || '2-10 Y',
            price,
            originalPrice,
            discountPercent,
            discountLabel: discountPercent > 0 ? `${discountPercent}% OFF` : '',
            rating: 4.8,
            reviewCount: 12,
            images,
            sizes: Array.from(new Set((p.variants || []).map((v: any) => v.size).filter(Boolean))) as string[],
            colors: Array.from(new Set((p.variants || []).map((v: any) => v.color).filter(Boolean))).map((c: any) => ({
              name: String(c),
              hex: '#3BA38B',
            })),
            inStock: stockCount > 0 || (p.variants || []).length > 0,
            isNewArrival: Boolean(p.isNewArrival),
            isBestSeller: Boolean(p.isBestSeller),
            description: p.description || '',
            material: '100% Cotton',
            features: Array.isArray(p.tags) ? p.tags : [],
          };
        });
      }
    }
  } catch {
    // fallback to demo if backend offline
  }
  return DEMO_PRODUCTS;
}

export async function fetchStoreCategories(): Promise<StoreCategory[]> {
  try {
    const res = await fetch(`${API_BASE}/categories`);
    if (res.ok) {
      const json = await res.json();
      const rows = Array.isArray(json?.data) ? json.data : Array.isArray(json) ? json : [];
      if (rows.length > 0) {
        return rows.map((c: any) => ({
          id: c.id,
          name: c.name,
          slug: c.slug,
          bg: 'bg-[#EBF7F4]',
          icon: 'boys' as const,
          image: c.imageUrl || '/images/hero-kids.jpg',
        }));
      }
    }
  } catch {
    // fallback to demo if backend offline
  }
  return DEMO_CATEGORIES;
}

export async function fetchStoreCoupons(): Promise<StoreCoupon[]> {
  try {
    const res = await fetch(`${API_BASE}/coupons`);
    if (res.ok) {
      const json = await res.json();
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
    }
  } catch {
    // fallback to demo if backend offline
  }
  return DEMO_COUPONS;
}

const HOPKID_COUPON_API_BASE =
  (import.meta.env.VITE_QUICKBOOM_API_URL as string | undefined) ||
  API_BASE ||
  'http://localhost:4000/api/v1';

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
