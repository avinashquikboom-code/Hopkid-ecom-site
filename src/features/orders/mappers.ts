import { partialProduct } from '@/features/catalog/mappers';
import { PLACEHOLDER_IMAGE, resolveMediaUrl } from '@/lib/media';
import type { ApiOrder } from './schemas';
import type { CustomerOrder, OrderStatus, TrackingStep } from './types';

const SHIPPED = ['SHIPPED', 'OUT_FOR_DELIVERY', 'DISPATCHED'];
const CANCELLED = ['CANCELLED', 'CANCELED', 'REJECTED'];

export function mapStatus(raw: string): OrderStatus {
  const status = raw.toUpperCase().replace(/[\s-]+/g, '_');
  if (status === 'DELIVERED' || status === 'COMPLETED') return 'Delivered';
  if (SHIPPED.includes(status)) return 'Shipped';
  if (CANCELLED.includes(status)) return 'Cancelled';
  return 'Processing';
}

const dateLabel = (iso: string) =>
  new Date(iso).toLocaleDateString('en-IN', { month: 'short', day: 'numeric', year: 'numeric' });

const timeLabel = (iso: string) =>
  new Date(iso).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' });

export function buildTimeline(
  status: OrderStatus,
  createdAt: string,
  updatedAt: string
): TrackingStep[] {
  const titles =
    status === 'Cancelled'
      ? ['Order Placed', 'Cancelled']
      : ['Order Placed', 'Processing', 'Shipped', 'Delivered'];
  const currentIndex = titles.indexOf(status);
  return titles.map((title, index) => {
    // The API gives the time of the first and the latest step only.
    const at = index === 0 ? createdAt : index === currentIndex ? updatedAt : null;
    const completed = index <= currentIndex;
    return {
      title,
      date: at ? dateLabel(at) : completed ? '' : 'Pending',
      time: at ? timeLabel(at) : '',
      completed,
      current: index === currentIndex,
    };
  });
}

export function mapOrder(o: ApiOrder): CustomerOrder {
  const status = mapStatus(o.status);
  const a = o.shippingAddress;
  return {
    id: o.orderNumber || o.id,
    date: dateLabel(o.createdAt),
    amount: o.grandTotal,
    status,
    paymentMethod: o.payments?.[0]?.method || 'Online',
    deliveryAddress: a
      ? [a.line1, a.line2, a.city, a.state, a.postalCode].filter(Boolean).join(', ')
      : '',
    items: (o.items ?? []).map((item) => ({
      variantId: item.variantId ?? undefined,
      product: partialProduct({
        id: item.variant?.productId ?? item.id ?? item.sku,
        name: item.productName,
        price: item.unitPrice,
        sku: item.sku,
        images: item.variant?.product?.images?.length
          ? item.variant.product.images.map(resolveMediaUrl)
          : [PLACEHOLDER_IMAGE],
      }),
      size: item.variant?.size || 'Standard',
      color: item.variant?.color || 'Default',
      quantity: item.quantity,
    })),
    timeline: buildTimeline(status, o.createdAt, o.updatedAt ?? o.createdAt),
  };
}
