import React, { useState } from 'react';
import { RiArrowLeftLine, RiInformationLine, RiLoader4Line, RiMailLine } from '@remixicon/react';
import { apiRequest } from '../../services/apiClient';

interface ForgotPasswordFormProps {
  onBack: () => void;
}

export const ForgotPasswordForm: React.FC<ForgotPasswordFormProps> = ({ onBack }) => {
  const [identifier, setIdentifier] = useState('');
  const [notice, setNotice] = useState<string | null>(null);
  const [isError, setIsError] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (loading) return;
    if (!identifier.trim()) {
      setIsError(true);
      setNotice('Please enter your registered email address or mobile number.');
      return;
    }
    setLoading(true);
    setNotice(null);
    setIsError(false);
    try {
      const res = await apiRequest<{ message?: string }>('/auth/forgot-password', {
        method: 'POST',
        body: JSON.stringify({ identifier: identifier.trim() }),
      });
      setNotice(
        res?.message ||
          'If an account matches those details, password reset instructions will be sent.'
      );
    } catch (err) {
      setIsError(true);
      setNotice(err instanceof Error ? err.message : 'Unable to process your request right now.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-4">
      <div>
        <h2 className="font-brand text-xl font-bold text-[#202124]">Reset Password</h2>
        <p className="mt-1 text-xs text-[#6B7280]">
          Enter your registered email or mobile number to request password recovery instructions.
        </p>
      </div>

      {notice && (
        <div
          role={isError ? 'alert' : 'status'}
          className={`flex items-start gap-2 rounded-xl border px-3.5 py-3 text-xs font-medium ${
            isError
              ? 'border-rose-200 bg-rose-50 text-rose-700'
              : 'border-[#D1EBE4] bg-[#E8F5F1] text-[#087C68]'
          }`}
        >
          <RiInformationLine className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{notice}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="forgot-identifier" className="mb-1.5 block text-xs font-bold text-[#202124]">
            Mobile Number / Email
          </label>
          <div className="relative">
            <RiMailLine className="pointer-events-none absolute top-1/2 left-3.5 h-4.5 w-4.5 -translate-y-1/2 text-[#9CA3AF]" aria-hidden="true" />
            <input
              id="forgot-identifier"
              type="text"
              disabled={loading}
              value={identifier}
              onChange={(e) => setIdentifier(e.target.value)}
              placeholder="Enter registered email or mobile"
              className="h-12 w-full rounded-xl border border-[#E5E7EB] bg-white pr-4 pl-11 text-sm font-medium text-[#202124] placeholder:text-[#9CA3AF] focus:border-[#3C9F89] focus:ring-3 focus:ring-[#3C9F89]/18 focus:outline-none disabled:bg-[#F7FAF9]"
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#3C9F89] to-[#087C68] text-sm font-bold text-white shadow-md transition-opacity hover:opacity-95 disabled:opacity-60"
        >
          {loading && <RiLoader4Line className="h-4 w-4 animate-spin" aria-hidden="true" />}
          <span>{loading ? 'Submitting...' : 'Send Reset Instructions'}</span>
        </button>
      </form>

      <button
        type="button"
        onClick={onBack}
        className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-bold text-[#087C68] hover:underline"
      >
        <RiArrowLeftLine className="h-4 w-4" aria-hidden="true" />
        Back to Login
      </button>
    </div>
  );
};
