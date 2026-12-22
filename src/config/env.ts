const clean = (value: unknown): string | undefined =>
  typeof value === 'string' && value ? value.replace(/\/$/, '') : undefined;

export const API_BASE =
  clean(import.meta.env.VITE_API_BASE_URL) ||
  clean(import.meta.env.VITE_API_URL) ||
  (import.meta.env.DEV ? '/api/v1' : 'https://api.hopkid.hariharibol.com/api/v1');

/** Host that serves uploaded media, which sits beside /api/v1. */
export const API_ORIGIN = API_BASE.replace(/\/api\/v1\/?$/, '');

/** Gift coupons use the main API unless a separate service is configured. */
export const GIFT_COUPON_API_BASE = clean(import.meta.env.VITE_QUICKBOOM_API_URL) || API_BASE;
