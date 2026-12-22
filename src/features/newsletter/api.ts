import { apiRequest, jsonBody } from '@/lib/http';

export const subscribeToNewsletter = (email: string) =>
  apiRequest('/storefront/newsletter', jsonBody('POST', { email }));
