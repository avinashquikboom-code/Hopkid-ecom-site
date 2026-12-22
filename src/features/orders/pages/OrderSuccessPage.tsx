import React, { useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { HopkidIcon } from '@/components/ui/HopkidIcon';
import { PrimaryButton, SecondaryButton } from '@/components/ui/UIPrimitives';

export const OrderSuccessPage: React.FC = () => {
  const { orderId = '' } = useParams<{ orderId: string }>();
  const navigate = useNavigate();

  useEffect(() => {
    document.title = `Order Placed ${orderId} — Hopkid`;
  }, [orderId]);

  return (
    <div className="mx-auto max-w-xl px-4 py-12 sm:px-6">
      <div className="rounded-3xl border border-line bg-white p-8 text-center shadow-sm">
        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-[#E7F8EA] text-[#22C55E]">
          <HopkidIcon name="checkCircle" className="h-12 w-12" />
        </div>
        <h1 className="mt-5 text-2xl font-extrabold text-ink sm:text-3xl">
          Order Placed Successfully!
        </h1>
        <p className="mt-2 text-sm text-ink-muted">
          Your order <span className="font-extrabold text-brand">{orderId}</span> has been placed successfully and is being prepared with care.
        </p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <PrimaryButton
            className="flex-1"
            onClick={() => navigate(`/tracking/${encodeURIComponent(orderId)}`)}
          >
            Track Order
          </PrimaryButton>
          <SecondaryButton
            className="flex-1"
            onClick={() => navigate('/shop')}
          >
            Continue Shopping
          </SecondaryButton>
        </div>
      </div>
    </div>
  );
};
