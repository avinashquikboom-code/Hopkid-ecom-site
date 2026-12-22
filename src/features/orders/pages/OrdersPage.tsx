import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { OrderCard } from '@/features/orders/components/OrderComponents';
import { EmptyState } from '@/components/ui/UIPrimitives';
import { useStore } from '@/store/StoreContext';
import type { OrderStatus } from '@/features/orders/types';

const FILTERS: ('All' | OrderStatus)[] = [
  'All',
  'Processing',
  'Shipped',
  'Delivered',
  'Cancelled',
];

export const OrdersPage: React.FC = () => {
  const { orders } = useStore();
  const navigate = useNavigate();
  const [filter, setFilter] = useState<'All' | OrderStatus>('All');

  useEffect(() => {
    document.title = 'My Orders — Hopkid';
  }, []);

  const filtered =
    filter === 'All' ? orders : orders.filter((o) => o.status === filter);

  return (
    <div className="mx-auto max-w-5xl px-4 py-6 sm:px-6">
      <h1 className="mb-5 text-2xl font-extrabold text-ink sm:text-3xl">
        My Orders
      </h1>

      <div className="mb-6 flex flex-wrap gap-2">
        {FILTERS.map((f) => (
          <button
            key={f}
            type="button"
            onClick={() => setFilter(f)}
            className={`rounded-xl border px-4 py-2 text-xs font-bold ${
              filter === f
                ? 'border-brand bg-brand text-white'
                : 'border-line bg-white text-ink'
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          icon="orders"
          title="No orders yet!"
          subtitle="Orders you place through checkout will appear here."
          actionLabel="Start Shopping"
          onAction={() => navigate('/shop')}
        />
      ) : (
        <div className="space-y-4">
          {filtered.map((order) => (
            <OrderCard key={order.id} order={order} />
          ))}
        </div>
      )}
    </div>
  );
};
