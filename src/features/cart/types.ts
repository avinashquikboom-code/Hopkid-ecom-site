import type { StoreProduct } from '@/features/catalog/types';

export interface CartItem {
  id?: string;
  variantId?: string;
  product: StoreProduct;
  size: string;
  color: string;
  quantity: number;
}
