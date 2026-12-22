import { z } from 'zod';
import { apiData, jsonBody } from '@/lib/http';
import { zAmount, zId, zText } from '@/lib/zod';
import type { CustomerProfile } from './types';

export const customerSchema = z.object({
  id: zId.optional(),
  fullName: zText,
  email: zText,
  phone: zText,
  loyaltyPoints: zAmount,
});

export const mapProfile = (c: z.output<typeof customerSchema>): CustomerProfile => ({
  id: c.id,
  name: c.fullName || 'Customer',
  email: c.email,
  phone: c.phone,
  loyaltyPoints: c.loyaltyPoints,
});

export const fetchMyProfile = async () =>
  mapProfile(await apiData('/customers/profile', customerSchema));

export const updateMyProfile = async (payload: {
  fullName?: string;
  email?: string;
  phone?: string;
}) => mapProfile(await apiData('/customers/profile', customerSchema, jsonBody('PATCH', payload)));
