import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CouponCard } from '@/features/coupons/components/CouponCard';
import { useStore } from '@/store/StoreContext';
import { fetchStoreCoupons } from '@/features/coupons/api';
import { useQuery } from '@/hooks/useQuery';

export const OffersPage: React.FC = () => {
  const { applyCouponCode } = useStore();
  const navigate = useNavigate();
  const { data: coupons, error, loading } = useQuery(fetchStoreCoupons, []);
  const [feedback, setFeedback] = useState<string | null>(null);

  useEffect(() => {
    document.title = 'Offers & Deals — Hopkid';
  }, []);

  return (
    <div className="mx-auto max-w-5xl space-y-8 px-4 py-6 sm:px-6">
      <div className="rounded-3xl bg-gradient-to-r from-brand to-brand-dark p-7 text-white sm:p-10">
        <span className="text-xs font-extrabold uppercase tracking-widest text-emerald-100">
          Seasonal Celebration
        </span>
        <h1 className="mt-2 text-2xl font-extrabold sm:text-4xl">
          Up to 40% OFF on Kids Fashion
        </h1>
        <p className="mt-2 max-w-lg text-sm text-emerald-50">
          Apply exclusive Hopkid coupon codes at checkout for extra savings.
        </p>
      </div>

      {feedback && (
        <div className="rounded-2xl border border-line bg-mint px-4 py-3 text-sm font-bold text-brand">
          {feedback}
        </div>
      )}

      <div className="space-y-4">
        <h2 className="text-xl font-extrabold text-ink">
          Available Coupons
        </h2>
        {!loading && !coupons?.length && (
          <p className="text-sm font-semibold text-ink-muted">
            {error ? error.message : 'No coupons are available right now. Please check back soon.'}
          </p>
        )}
        {coupons?.map((coupon) => (
          <CouponCard
            key={coupon.code}
            coupon={coupon}
            onUseCode={async (code) => {
              const res = await applyCouponCode(code);
              setFeedback(res.message);
              if (res.ok) navigate('/cart');
            }}
          />
        ))}
      </div>
    </div>
  );
};
