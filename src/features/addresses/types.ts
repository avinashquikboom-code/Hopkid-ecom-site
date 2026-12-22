export interface Address {
  id: string;
  label: string;
  name: string;
  phone: string;
  alternatePhone?: string;
  line: string;
  houseNumber?: string;
  streetAddress?: string;
  landmark?: string;
  city: string;
  state?: string;
  pincode: string;
  addressType?: 'Home' | 'Work' | 'Other';
  isDefault?: boolean;
}
