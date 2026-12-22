import { API_ORIGIN } from '@/config/env';

export const PLACEHOLDER_IMAGE = '/images/hero-kids.jpg';

export function resolveMediaUrl(url?: string | null): string {
  if (!url) return PLACEHOLDER_IMAGE;
  if (/^https?:\/\//.test(url) || url.startsWith('/images/')) return url;
  return `${API_ORIGIN}${url.startsWith('/') ? '' : '/'}${url}`;
}
