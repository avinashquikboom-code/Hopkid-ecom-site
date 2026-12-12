import React, { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
import {
  requestHopKidCashRewardFromSite,
  verifyHopKidGiftCoupon,
  type VerifiedHopKidGiftCoupon,
} from '../services/storeService';

export const RedeemCouponPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { applyHopKidGiftCoupon } = useStore();

  const initialToken = searchParams.get('token') || '';
  const initialCode = searchParams.get('code') || '';

  const [codeInput, setCodeInput] = useState(initialCode);
  const [guardianMobile, setGuardianMobile] = useState('');
  const [verified, setVerified] = useState<VerifiedHopKidGiftCoupon | null>(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<{ ok: boolean; text: string } | null>(null);
  const [cashRequested, setCashRequested] = useState(false);

  useEffect(() => {
    document.title = 'Redeem ₹1,000 HopKid Gift Coupon — Hopkid';
    if (initialToken || initialCode) {
      setLoading(true);
      verifyHopKidGiftCoupon({
        ...(initialToken ? { token: initialToken } : {}),
        ...(initialCode ? { code: initialCode } : {}),
      })
        .then((res) => {
          setVerified(res);
          setCodeInput(res.code);
        })
        .catch((err) => {
          setMessage({
            ok: false,
            text: err instanceof Error ? err.message : 'Unable to verify coupon.',
          });
        })
        .finally(() => setLoading(false));
    }
  }, [initialToken, initialCode]);

  const handleVerify = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage(null);
    try {
      const res = await verifyHopKidGiftCoupon({
        code: codeInput.trim().toUpperCase(),
        guardianMobile: guardianMobile.trim() || undefined,
      });
      setVerified(res);
    } catch (err) {
      setVerified(null);
      setMessage({
        ok: false,
        text: err instanceof Error ? err.message : 'Invalid coupon code.',
      });
    } finally {
      setLoading(false);
    }
  };

  const handleUseForShopping = async () => {
    const res = await applyHopKidGiftCoupon(
      initialToken || verified?.code || codeInput,
      guardianMobile.trim() || undefined,
    );
    setMessage({ ok: res.ok, text: res.message });
    if (res.ok) {
      navigate('/cart');
    }
  };

  const handleRequestCash = async () => {
    if (!guardianMobile.trim()) {
      setMessage({
        ok: false,
        text: 'Please enter the registered guardian mobile number to request ₹1,000 cash.',
      });
      return;
    }
    setLoading(true);
    setMessage(null);
    try {
      await requestHopKidCashRewardFromSite({
        ...(initialToken ? { token: initialToken } : { code: verified?.code || codeInput }),
        guardianMobile: guardianMobile.trim(),
        notes: 'Requested ₹1,000 cash reward via HopKid website.',
      });
      setCashRequested(true);
      setMessage({
        ok: true,
        text: 'Your ₹1,000 Cash Reward request has been submitted! Quickboom Admin will verify and process your payout.',
      });
    } catch (err) {
      setMessage({
        ok: false,
        text: err instanceof Error ? err.message : 'Unable to request cash reward.',
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-2xl space-y-6 px-4 py-8 sm:px-6">
      <div className="rounded-3xl bg-gradient-to-r from-[#3BA38B] to-[#057A70] p-7 text-white shadow-sm">
        <span className="inline-block rounded-full bg-white/15 px-3 py-1 text-xs font-bold uppercase tracking-wider">
          HopKid Gift Coupon
        </span>
        <h1 className="mt-2 text-2xl font-extrabold sm:text-3xl">
          Redeem Your ₹1,000 Reward
        </h1>
        <p className="mt-1 text-sm text-emerald-50">
          Choose either ₹1,000 off HopKid Kids Wear shopping OR request a ₹1,000 cash reward (mutually exclusive).
        </p>
      </div>

      <form
        onSubmit={handleVerify}
        className="space-y-4 rounded-2xl border border-[#EBEBEB] bg-white p-6 shadow-xs"
      >
        <div>
          <label className="mb-1 block text-xs font-bold text-[#242424]">
            Coupon Code
          </label>
          <input
            type="text"
            value={codeInput}
            onChange={(e) => setCodeInput(e.target.value)}
            placeholder="HOPKID-XXXX-XXXX"
            className="h-11 w-full rounded-xl border border-[#EBEBEB] px-3 font-mono text-sm font-bold uppercase focus:border-[#3BA38B] focus:outline-none"
          />
        </div>
        <div>
          <label className="mb-1 block text-xs font-bold text-[#242424]">
            Registered Guardian Mobile (for verification)
          </label>
          <input
            type="tel"
            value={guardianMobile}
            onChange={(e) => setGuardianMobile(e.target.value)}
            placeholder="+91 98765 43210"
            className="h-11 w-full rounded-xl border border-[#EBEBEB] px-3 text-sm focus:border-[#3BA38B] focus:outline-none"
          />
        </div>
        <button
          type="submit"
          disabled={loading}
          className="h-11 w-full rounded-xl bg-[#3BA38B] text-sm font-bold text-white hover:bg-[#057A70] disabled:opacity-60"
        >
          {loading ? 'Verifying…' : 'Verify Coupon'}
        </button>
      </form>

      {message && (
        <div
          className={`rounded-2xl border px-4 py-3 text-sm font-semibold ${
            message.ok
              ? 'border-[#BCE7D9] bg-[#EBF7F4] text-[#133C33]'
              : 'border-rose-200 bg-rose-50 text-rose-700'
          }`}
        >
          {message.text}
        </div>
      )}

      {verified && !cashRequested && (
        <div className="space-y-4 rounded-2xl border border-[#CDEBE2] bg-[#EDF9F5] p-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="text-xs font-bold uppercase text-[#3BA38B]">Verified Benefit</p>
              <h2 className="text-xl font-extrabold text-[#133C33]">
                Worth ₹{verified.benefitAmount.toLocaleString('en-IN')}
              </h2>
              <p className="text-xs text-[#526560]">
                {verified.recipientName ? `Recipient: ${verified.recipientName} • ` : ''}
                Code: <span className="font-mono font-bold">{verified.code}</span>
              </p>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <button
              type="button"
              onClick={handleUseForShopping}
              className="rounded-xl bg-[#3BA38B] px-4 py-3 text-sm font-bold text-white hover:bg-[#057A70]"
            >
              Shop for Kids Wear (Apply ₹1,000)
            </button>
            <button
              type="button"
              onClick={handleRequestCash}
              disabled={loading}
              className="rounded-xl border border-[#3BA38B] bg-white px-4 py-3 text-sm font-bold text-[#133C33] hover:bg-[#EBF7F4]"
            >
              Request ₹1,000 Cash Instead
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
