import React, { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { HopkidIcon } from '../components/HopkidIcon';
import { OrderTimeline } from '../components/common/OrderComponents';
import { useStore } from '../context/StoreContext';

export const OrderTrackingPage: React.FC = () => {
  const { orderId } = useParams<{ orderId: string }>();
  const { orders } = useStore();
  const decodedId = decodeURIComponent(orderId ?? '#HPK2469');
  const order = orders.find((o) => o.id === decodedId) ?? orders[0];

  useEffect(() => {
    document.title = `Track Order ${order.id} — Hopkid`;
  }, [order.id]);

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-6 sm:px-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-extrabold text-[#171322]">
          Track Order {order.id}
        </h1>
        <Link
          to="/orders"
          className="inline-flex items-center gap-1 text-xs font-bold text-[#6A0DAD] hover:underline"
        >
          <HopkidIcon name="arrowLeft" className="h-4 w-4" />
          All Orders
        </Link>
      </div>

      <div className="grid gap-6 md:grid-cols-12">
        <div className="space-y-4 md:col-span-5">
          <div className="rounded-2xl border border-[#E8E5EF] bg-white p-5">
            <h2 className="text-sm font-extrabold text-[#171322]">
              Order Summary
            </h2>
            <p className="mt-1 text-xs text-[#6B7280]">
              Placed on {order.date} • {order.paymentMethod}
            </p>
            <p className="mt-2 text-lg font-extrabold text-[#6A0DAD]">
              ₹{order.amount.toLocaleString('en-IN')}
            </p>
            <div className="mt-4 space-y-3 border-t border-[#E8E5EF] pt-3">
              {order.items.map((item) => (
                <div key={item.product.id} className="flex items-center gap-3">
                  <img
                    src={item.product.images[0]}
                    alt={item.product.name}
                    className="h-12 w-12 rounded-xl object-cover"
                  />
                  <div className="min-w-0">
                    <p className="truncate text-xs font-bold text-[#171322]">
                      {item.product.name}
                    </p>
                    <p className="text-[11px] text-[#6B7280]">
                      Size: {item.size} • Qty: {item.quantity}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-[#E8E5EF] bg-white p-5">
            <h2 className="text-sm font-extrabold text-[#171322]">
              Delivery Address
            </h2>
            <p className="mt-1.5 text-xs text-[#6B7280]">
              {order.deliveryAddress}
            </p>
          </div>
        </div>

        <div className="rounded-2xl border border-[#E8E5EF] bg-white p-6 md:col-span-7">
          <h2 className="mb-5 text-base font-extrabold text-[#171322]">
            Live Shipment Timeline
          </h2>
          <OrderTimeline steps={order.timeline} />
        </div>
      </div>
    </div>
  );
};
