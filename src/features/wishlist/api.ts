import { z } from 'zod';
import { apiData, apiRequest, jsonBody } from '@/lib/http';
import { zId } from '@/lib/zod';

const wishlistSchema = z
  .array(z.object({ productId: zId }))
  .nullish()
  .transform((rows) => (rows ?? []).map((row) => row.productId));

export const fetchMyWishlist = () => apiData('/wishlist', wishlistSchema);

export const mergeServerWishlist = (productIds: string[]) =>
  apiData('/wishlist/merge', wishlistSchema, jsonBody('POST', { productIds }));

export const addServerWishlistItem = (productId: string) =>
  apiRequest(`/wishlist/${encodeURIComponent(productId)}`, jsonBody('POST'));

export const removeServerWishlistItem = (productId: string) =>
  apiRequest(`/wishlist/${encodeURIComponent(productId)}`, jsonBody('DELETE'));
