import React from 'react';
import { Link } from 'react-router-dom';
import type { CartItem, CustomerOrder, OrderStatus, TrackingStep } from '../../types/store';
import { HopkidIcon } from '../HopkidIcon';
import { QuantitySelector } from './Selectors';
import { ProductPrice } from './UIPrimitives';

export const CartItemRow: React.FC<{
  item: CartItem;
  onDecrement: () => void;
  onIncrement: () => void;
  onRemove: () => void;
}> = ({ item, onDecrement, onIncrement, onRemove }) => (
  <div className="flex flex-col gap-4 rounded-2xl border border-[#E8E5EF] bg-white p-4 sm:flex-row sm:items-center">
    <Link to={`/product/${item.product.id}`} className="shrink-0">
      <img
        src={item.product.images[0]}
        alt={item.product.name}
        className="h-24 w-24 rounded-xl object-cover bg-[#F4EAFE]"
      />
    </Link>
    <div className="flex-1 min-w-0">
      <div className="flex items-start justify-between gap-2">
        <Link
          to={`/product/${item.product.id}`}
          className="text-base font-bold text-[#171322] hover:text-[#6A0DAD]"
        >
          {item.product.name}
        </Link>
        <button
          type="button"
          onClick={onRemove}
          aria-label="Remove item"
          className="rounded-lg p-1.5 text-[#6B7280] hover:bg-rose-50 hover:text-[#EF4444]"
        >
          <HopkidIcon name="delete" className="h-4 w-4" />
        </button>
      </div>
      <p className="mt-0.5 text-xs font-semibold text-[#6B7280]">
        Size: {item.size} • Color: {item.color}
      </p>
      <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
        <ProductPrice
          price={item.product.price * item.quantity}
          originalPrice={item.product.originalPrice * item.quantity}
        />
        <QuantitySelector
          quantity={item.quantity}
          onDecrement={onDecrement}
          onIncrement={onIncrement}
        />
      </div>
    </div>
  </div>
);

const STATUS_BADGE: Record<OrderStatus, string> = {
  Delivered: 'bg-[#E7F8EA] text-[#15803D]',
  Shipped: 'bg-[#E8F2FF] text-[#1D4ED8]',
  Processing: 'bg-[#FFF3DF] text-[#B45309]',
  Cancelled: 'bg-[#FCE7F3] text-[#BE185D]',
};

export const OrderCard: React.FC<{ order: CustomerOrder }> = ({ order }) => {
  const primary = order.items[0];
  return (
    <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#E8E5EF] bg-white p-4 shadow-2xs">
      <div className="flex items-center gap-4 min-w-0">
        {primary && (
          <img
            src={primary.product.images[0]}
            alt={primary.product.name}
            className="h-18 w-18 shrink-0 rounded-xl object-cover bg-[#F4EAFE]"
          />
        )}
        <div className="min-w-0">
          <div className="flex items-center gap-2.5">
            <span className="text-xs font-extrabold text-[#6A0DAD]">
              {order.id}
            </span>
            <span
              className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${STATUS_BADGE[order.status]}`}
            >
              {order.status}
            </span>
          </div>
          <p className="mt-1 truncate text-sm font-bold text-[#171322]">
            {primary ? primary.product.name : 'Hopkid Order'}
            {order.items.length > 1 ? ` + ${order.items.length - 1} more` : ''}
          </p>
          <p className="mt-0.5 text-xs font-medium text-[#6B7280]">
            Placed on {order.date} • Total: ₹{order.amount.toLocaleString('en-IN')}
          </p>
        </div>
      </div>

      <Link
        to={`/tracking/${encodeURIComponent(order.id)}`}
        className="inline-flex items-center gap-1.5 rounded-xl bg-[#F4EAFE] px-4 py-2 text-xs font-bold text-[#6A0DAD] hover:bg-[#6A0DAD] hover:text-white"
      >
        Track Order
        <HopkidIcon name="chevronRight" className="h-4 w-4" />
      </Link>
    </div>
  );
};

export const OrderTimeline: React.FC<{ steps: TrackingStep[] }> = ({ steps }) => (
  <div className="space-y-0">
    {steps.map((step, idx) => {
      const isLast = idx === steps.length - 1;
      const dotClass = step.current
        ? 'bg-[#6A0DAD] border-[#6A0DAD] text-white'
        : step.completed
        ? 'bg-[#22C55E] border-[#22C55E] text-white'
        : 'bg-[#FCFAFF] border-[#E8E5EF] text-[#6B7280]';

      return (
        <div key={step.title} className="flex gap-4">
          <div className="flex flex-col items-center">
            <div
              className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border ${dotClass}`}
            >
              <HopkidIcon
                name={
                  step.current
                    ? 'shipping'
                    : step.completed
                    ? 'check'
                    : 'circle'
                }
                active={step.current}
                className="h-4 w-4"
              />
            </div>
            {!isLast && (
              <div
                className={`my-1 w-0.5 flex-1 min-h-[28px] ${
                  step.completed ? 'bg-[#22C55E]' : 'bg-[#E8E5EF]'
                }`}
              />
            )}
          </div>
          <div className="flex flex-1 items-start justify-between pb-6">
            <div>
              <p
                className={`text-sm font-bold ${
                  step.completed || step.current
                    ? 'text-[#171322]'
                    : 'text-[#6B7280]'
                }`}
              >
                {step.title}
              </p>
              <p className="text-xs text-[#6B7280]">{step.date}</p>
            </div>
            <span className="text-xs font-semibold text-[#6B7280]">
              {step.time}
            </span>
          </div>
        </div>
      );
    })}
  </div>
);
