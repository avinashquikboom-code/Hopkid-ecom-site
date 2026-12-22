import React, { useEffect } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { HopkidIcon } from '@/components/ui/HopkidIcon';
import { OrderTimeline } from '@/features/orders/components/OrderComponents';
import { EmptyState } from '@/components/ui/UIPrimitives';
import { useStore } from '@/store/StoreContext';

export const OrderTrackingPage: React.FC = () => {
  const { orderId } = useParams<{ orderId: string }>();
  const { orders, ordersLoading } = useStore();
  const navigate = useNavigate();
  const order = orders.find((o) => o.id === orderId);

  useEffect(() => {
    document.title = `Track Order ${orderId} — Hopkid`;
  }, [orderId]);

  if (!order) {
    return ordersLoading ? (
      <p role="status" className="py-20 text-center text-sm font-bold text-ink-muted">
        Loading your order…
      </p>
    ) : (
      <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
        <EmptyState
          icon="orders"
          title="We can't find this order"
          subtitle="Check the order number, or open it from your orders."
          actionLabel="My Orders"
          onAction={() => navigate('/orders')}
        />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-6 sm:px-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-extrabold text-ink">
          Track Order {order.id}
        </h1>
        <Link
          to="/orders"
          className="inline-flex items-center gap-1 text-xs font-bold text-brand hover:underline"
        >
          <HopkidIcon name="arrowLeft" className="h-4 w-4" />
          All Orders
        </Link>
      </div>

      <div className="grid gap-6 md:grid-cols-12">
        <div className="space-y-4 md:col-span-5">
          <div className="rounded-2xl border border-line bg-white p-5">
            <h2 className="text-sm font-extrabold text-ink">
              Order Summary
            </h2>
            <p className="mt-1 text-xs text-ink-muted">
              Placed on {order.date} • {order.paymentMethod}
            </p>
            <p className="mt-2 text-lg font-extrabold text-brand">
              ₹{order.amount.toLocaleString('en-IN')}
            </p>
            <div className="mt-4 space-y-3 border-t border-line pt-3">
              {order.items.map((item) => (
                <div key={`${item.product.id}-${item.size}-${item.color}`} className="flex items-center gap-3">
                  <img
                    src={item.product.images[0]}
                    alt={item.product.name}
                    className="h-12 w-12 rounded-xl object-cover"
                  />
                  <div className="min-w-0">
                    <p className="truncate text-xs font-bold text-ink">
                      {item.product.name}
                    </p>
                    <p className="text-[11px] text-ink-muted">
                      Size: {item.size} • Qty: {item.quantity}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-line bg-white p-5">
            <h2 className="text-sm font-extrabold text-ink">
              Delivery Address
            </h2>
            <p className="mt-1.5 text-xs text-ink-muted">
              {order.deliveryAddress}
            </p>
          </div>
        </div>

        <div className="rounded-2xl border border-line bg-white p-6 md:col-span-7">
          <h2 className="mb-5 text-base font-extrabold text-ink">
            Live Shipment Timeline
          </h2>
          <OrderTimeline steps={order.timeline} />
        </div>
      </div>
    </div>
  );
};
