import React, { useState } from 'react';
import type { StoreCoupon } from '../../types/store';
import { HopkidIcon } from '../HopkidIcon';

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
    <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#EBEBEB] bg-white p-5 shadow-2xs">
      <div className="flex items-start gap-3.5">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#EBF7F4] text-[#3BA38B]">
          <HopkidIcon name="coupon" className="h-6 w-6" />
        </div>
        <div>
          <div className="flex items-center gap-2">
            <span className="rounded-lg bg-[#D7EFE9] px-2.5 py-0.5 text-xs font-extrabold text-[#3BA38B]">
              {coupon.code}
            </span>
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#545454] hover:text-[#3BA38B]"
            >
              <HopkidIcon name={copied ? 'check' : 'copy'} className="h-3.5 w-3.5" />
              {copied ? 'Copied' : 'Copy'}
            </button>
          </div>
          <p className="mt-1.5 text-sm font-bold text-[#242424]">
            {coupon.description}
          </p>
          <p className="mt-0.5 text-xs text-[#545454]">
            Min. order ₹{coupon.minOrderAmount} • {coupon.expiryDate}
          </p>
        </div>
      </div>

      <button
        type="button"
        onClick={() => onUseCode(coupon.code)}
        className="rounded-xl bg-[#3BA38B] px-4 py-2 text-xs font-bold text-white hover:bg-[#057A70]"
      >
        Use Code
      </button>
    </div>
  );
};
