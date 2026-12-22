import type { z } from 'zod';
import { partialProduct } from '@/features/catalog/mappers';
import { apiData, apiRequest, jsonBody } from '@/lib/http';
import { PLACEHOLDER_IMAGE, resolveMediaUrl } from '@/lib/media';
import { cartSchema } from './schemas';
import type { CartItem } from './types';

export function mapCart(cart: z.output<typeof cartSchema>): CartItem[] {
  return (cart?.items ?? []).map(({ id, variantId, quantity, variant }) => {
    const price = variant?.sellingPrice ?? 0;
    return {
      id,
      variantId,
      product: partialProduct({
        id: variant?.product?.id ?? variantId,
        sku: variant?.sku ?? '',
        name: variant?.product?.name || variant?.title || 'Hopkid Product',
        price,
        originalPrice: variant?.mrp || price,
        images: variant?.product?.images?.length
          ? variant.product.images.map(resolveMediaUrl)
          : [PLACEHOLDER_IMAGE],
        defaultVariantId: variantId,
      }),
      size: variant?.size || variant?.title || 'Standard',
      color: variant?.color || 'Default',
      quantity,
    };
  });
}

const cartRequest = async (path: string, options?: RequestInit) =>
  mapCart(await apiData(path, cartSchema, options));

export const fetchMyCart = () => cartRequest('/cart');

export const mergeServerCart = (items: Array<{ variantId: string; quantity: number }>) =>
  cartRequest('/cart/merge', jsonBody('POST', { items }));

export const addServerCartItem = (variantId: string, quantity = 1) =>
  cartRequest('/cart/items', jsonBody('POST', { variantId, quantity }));

export const updateServerCartItem = (itemId: string, quantity: number) =>
  cartRequest(`/cart/items/${itemId}`, jsonBody('PATCH', { quantity }));

export const removeServerCartItem = (itemId: string) =>
  cartRequest(`/cart/items/${itemId}`, jsonBody('DELETE'));

export const clearServerCart = () => apiRequest('/cart', jsonBody('DELETE'));
