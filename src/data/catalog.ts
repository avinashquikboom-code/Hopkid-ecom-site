import type { HopkidWebIconName } from '../components/HopkidIcon';

export interface StoreCategory {
  id: string;
  name: string;
  bg: string;
  icon: HopkidWebIconName;
}

export interface StoreProduct {
  id: string;
  name: string;
  category: string;
  price: number;
  originalPrice: number;
  discount: string;
  rating: number;
  image: string;
  sizes: string[];
}

export const CATEGORIES: StoreCategory[] = [
  { id: 'boys', name: 'Boys Collection', bg: 'bg-[#EBF7F4]', icon: 'boys' },
  { id: 'girls', name: 'Girls Collection', bg: 'bg-[#FFE4D4]', icon: 'girls' },
  { id: 'baby', name: 'Baby & Newborn', bg: 'bg-[#EBF7F4]', icon: 'baby' },
  { id: 'toys', name: 'Toys & Games', bg: 'bg-[#F1F3CD]', icon: 'toys' },
  { id: 'ethnic', name: 'Ethnic Wear', bg: 'bg-[#EBF7F4]', icon: 'ethnic' },
  { id: 'accessories', name: 'Accessories', bg: 'bg-[#E7F8EA]', icon: 'accessories' },
  { id: 'footwear', name: 'Footwear', bg: 'bg-[#EBF7F4]', icon: 'footwear' },
  { id: 'gear', name: 'Baby Gear', bg: 'bg-[#FFE4D4]', icon: 'gear' },
];

export const PRODUCTS: StoreProduct[] = [
  {
    id: 'p1',
    name: 'Dino Print T-Shirt (Boys)',
    category: 'boys',
    price: 419,
    originalPrice: 599,
    discount: '30% OFF',
    rating: 4.8,
    image: '/images/dino-tshirt.jpg',
    sizes: ['1–2 Y', '3–4 Y', '5–6 Y', '7–8 Y'],
  },
  {
    id: 'p2',
    name: 'Hoodie Sweatshirt (Purple)',
    category: 'boys',
    price: 799,
    originalPrice: 1199,
    discount: '33% OFF',
    rating: 4.9,
    image: '/images/purple-hoodie.jpg',
    sizes: ['1–2 Y', '3–4 Y', '5–6 Y', '7–8 Y'],
  },
  {
    id: 'p3',
    name: 'Girls Frill Party Dress',
    category: 'girls',
    price: 899,
    originalPrice: 1299,
    discount: '31% OFF',
    rating: 4.7,
    image: '/images/frill-dress.jpg',
    sizes: ['1–2 Y', '3–4 Y', '5–6 Y', '7–8 Y'],
  },
  {
    id: 'p4',
    name: 'Denim Jacket Classic',
    category: 'boys',
    price: 1049,
    originalPrice: 1499,
    discount: '30% OFF',
    rating: 4.6,
    image: '/images/offers-clothes.jpg',
    sizes: ['1–2 Y', '3–4 Y', '5–6 Y', '7–8 Y'],
  },
];
