import React, { useState } from 'react';
import type { StoreCoupon } from '@/features/coupons/types';
import { HopkidIcon } from '@/components/ui/HopkidIcon';

export const CouponCard: React.FC<{
  coupon: StoreCoupon;
  onUseCode: (code: string) => void;
}> = ({ coupon, onUseCode }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard?.writeText(coupon.code);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-line bg-white p-5 shadow-2xs">
      <div className="flex items-start gap-3.5">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-mint text-brand">
          <HopkidIcon name="coupon" className="h-6 w-6" />
        </div>
        <div>
          <div className="flex items-center gap-2">
            <span className="rounded-lg bg-mint-strong px-2.5 py-0.5 text-xs font-extrabold text-brand">
              {coupon.code}
            </span>
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1 text-xs font-semibold text-ink-muted hover:text-brand"
            >
              <HopkidIcon name={copied ? 'check' : 'copy'} className="h-3.5 w-3.5" />
              {copied ? 'Copied' : 'Copy'}
            </button>
          </div>
          <p className="mt-1.5 text-sm font-bold text-ink">
            {coupon.description}
          </p>
          <p className="mt-0.5 text-xs text-ink-muted">
            Min. order ₹{coupon.minOrderAmount} • {coupon.expiryDate}
          </p>
        </div>
      </div>

      <button
        type="button"
        onClick={() => onUseCode(coupon.code)}
        className="rounded-xl bg-brand px-4 py-2 text-xs font-bold text-white hover:bg-brand-dark"
      >
        Use Code
      </button>
    </div>
  );
};
