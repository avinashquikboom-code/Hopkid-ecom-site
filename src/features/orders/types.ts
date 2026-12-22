import type { CartItem } from '@/features/cart/types';

export type OrderStatus = 'Processing' | 'Shipped' | 'Delivered' | 'Cancelled';

export interface TrackingStep {
  title: string;
  date: string;
  time: string;
  completed: boolean;
  current: boolean;
}

export interface CustomerOrder {
  id: string;
  date: string;
  amount: number;
  status: OrderStatus;
  paymentMethod: string;
  deliveryAddress: string;
  items: CartItem[];
  timeline: TrackingStep[];
}

export type DeliveryMethod = 'standard' | 'express';

export interface ShippingOption {
  code: DeliveryMethod;
  name: string;
  charge: number;
  estimatedDeliveryTime: string;
}
