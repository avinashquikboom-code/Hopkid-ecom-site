import { z } from 'zod';
import { customerSchema } from '@/features/account/api';
import { apiData, apiRequest, jsonBody } from '@/lib/http';

const DEVICE_NAME = 'Hopkid Web Storefront';

const authSchema = z.object({
  accessToken: z.string(),
  refreshToken: z.string().nullish(),
  customer: customerSchema,
});

export type AuthResult = z.output<typeof authSchema>;

export const loginWebCustomer = (identifier: string, password: string) =>
  apiData(
    '/auth/login',
    authSchema,
    jsonBody('POST', { identifier, password, deviceName: DEVICE_NAME })
  );

export const registerWebCustomer = (payload: {
  fullName: string;
  email: string;
  phone?: string;
  password: string;
}) =>
  apiData('/auth/register', authSchema, jsonBody('POST', { ...payload, deviceName: DEVICE_NAME }));

export async function logoutWebCustomer(refreshToken: string | null): Promise<void> {
  if (!refreshToken) return;
  await apiRequest('/auth/logout', jsonBody('POST', { refreshToken })).catch(() => {});
}

export const requestPasswordReset = (identifier: string) =>
  apiRequest<{ message?: string }>('/auth/forgot-password', jsonBody('POST', { identifier }));

export const resetPassword = (token: string, password: string) =>
  apiRequest<{ message?: string }>('/auth/reset-password', jsonBody('POST', { token, password }));
