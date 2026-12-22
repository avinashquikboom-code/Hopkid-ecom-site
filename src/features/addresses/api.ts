import { z } from 'zod';
import { apiData, apiRequest, jsonBody } from '@/lib/http';
import { zFlag, zId, zText } from '@/lib/zod';
import type { Address } from './types';

const addressSchema = z.object({
  id: zId,
  fullName: zText,
  mobileNumber: zText,
  alternateMobileNumber: zText,
  pincode: zText,
  houseNumber: zText,
  streetAddress: zText,
  landmark: zText,
  city: zText,
  state: zText,
  addressType: z.enum(['Home', 'Work', 'Other']).catch('Home'),
  isDefault: zFlag,
});

const mapAddress = (a: z.output<typeof addressSchema>): Address => ({
  id: a.id,
  label: a.addressType,
  name: a.fullName || 'Customer',
  phone: a.mobileNumber,
  alternatePhone: a.alternateMobileNumber,
  houseNumber: a.houseNumber,
  streetAddress: a.streetAddress,
  landmark: a.landmark,
  line: [a.houseNumber, a.streetAddress].filter(Boolean).join(', '),
  city: a.city,
  state: a.state,
  pincode: a.pincode,
  addressType: a.addressType,
  isDefault: a.isDefault,
});

const toPayload = (address: Partial<Omit<Address, 'id'>>) => ({
  fullName: address.name,
  mobileNumber: address.phone,
  alternateMobileNumber: address.alternatePhone || null,
  pincode: address.pincode,
  houseNumber: address.houseNumber || address.line,
  streetAddress: address.streetAddress || '',
  landmark: address.landmark || null,
  city: address.city,
  state: address.state || '',
  addressType: address.addressType || address.label || 'Home',
  isDefault: address.isDefault,
});

const PATH = '/customers/addresses';

export const fetchMyAddresses = async () =>
  (await apiData(PATH, z.array(addressSchema))).map(mapAddress);

export const createMyAddress = async (address: Omit<Address, 'id'>) =>
  mapAddress(await apiData(PATH, addressSchema, jsonBody('POST', toPayload(address))));

export const updateMyAddress = async (id: string, address: Partial<Omit<Address, 'id'>>) =>
  mapAddress(await apiData(`${PATH}/${id}`, addressSchema, jsonBody('PATCH', toPayload(address))));

export const deleteMyAddress = (id: string) => apiRequest(`${PATH}/${id}`, jsonBody('DELETE'));

export const setDefaultMyAddress = async (id: string) =>
  mapAddress(await apiData(`${PATH}/${id}/default`, addressSchema, jsonBody('PATCH')));
