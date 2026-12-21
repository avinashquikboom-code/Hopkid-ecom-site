import React, { useState } from 'react';
import {
  RiArrowRightLine,
  RiErrorWarningLine,
  RiEyeLine,
  RiEyeOffLine,
  RiLoader4Line,
  RiLockPasswordLine,
  RiMailLine,
  RiPhoneLine,
  RiUser3Line,
} from '@remixicon/react';

interface SignupFormProps {
  onSubmit: (payload: {
    name: string;
    mobile: string;
    email: string;
    password: string;
  }) => Promise<{ ok: boolean; error?: string }>;
}

const inputBase =
  'h-11 w-full rounded-xl border border-[#E5E7EB] bg-white pl-10 text-sm font-medium text-[#202124] placeholder:text-[#9CA3AF] transition-[border-color,box-shadow] duration-200 focus:border-[#3C9F89] focus:ring-3 focus:ring-[#3C9F89]/18 focus:outline-none disabled:bg-[#F7FAF9]';

export const SignupForm: React.FC<SignupFormProps> = ({ onSubmit }) => {
  const [name, setName] = useState('');
  const [mobile, setMobile] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [accepted, setAccepted] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (loading) return;
    setError(null);

    if (!name.trim() || name.trim().length < 2) {
      setError('Please enter your full name.');
      return;
    }
    if (mobile.replace(/\D/g, '').length < 10) {
      setError('Please enter a valid 10-digit mobile number.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }
    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }
    if (!accepted) {
      setError('Please accept the Terms & Conditions to continue.');
      return;
    }

    setLoading(true);
    try {
      const res = await onSubmit({
        name: name.trim(),
        mobile: mobile.trim(),
        email: email.trim(),
        password,
      });
      if (!res.ok) setError(res.error || 'Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-3">
      {error && (
        <div
          role="alert"
          className="flex items-start gap-2 rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-semibold text-rose-700"
        >
          <RiErrorWarningLine className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{error}</span>
        </div>
      )}

      <div>
        <label htmlFor="signup-name" className="mb-1 block text-xs font-bold text-[#202124]">
          Full Name
        </label>
        <div className="relative">
          <RiUser3Line className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#9CA3AF]" aria-hidden="true" />
          <input
            id="signup-name"
            type="text"
            autoComplete="name"
            disabled={loading}
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter your full name"
            className={`${inputBase} pr-3`}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div>
          <label htmlFor="signup-mobile" className="mb-1 block text-xs font-bold text-[#202124]">
            Mobile Number
          </label>
          <div className="relative">
            <RiPhoneLine className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#9CA3AF]" aria-hidden="true" />
            <input
              id="signup-mobile"
              type="tel"
              autoComplete="tel"
              disabled={loading}
              value={mobile}
              onChange={(e) => setMobile(e.target.value)}
              placeholder="10-digit mobile"
              className={`${inputBase} pr-3`}
            />
          </div>
        </div>
        <div>
          <label htmlFor="signup-email" className="mb-1 block text-xs font-bold text-[#202124]">
            Email Address
          </label>
          <div className="relative">
            <RiMailLine className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#9CA3AF]" aria-hidden="true" />
            <input
              id="signup-email"
              type="email"
              autoComplete="email"
              disabled={loading}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className={`${inputBase} pr-3`}
            />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div>
          <label htmlFor="signup-password" className="mb-1 block text-xs font-bold text-[#202124]">
            Password
          </label>
          <div className="relative">
            <RiLockPasswordLine className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#9CA3AF]" aria-hidden="true" />
            <input
              id="signup-password"
              type={showPassword ? 'text' : 'password'}
              autoComplete="new-password"
              disabled={loading}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Min 6 chars"
              className={`${inputBase} pr-9`}
            />
            <button
              type="button"
              onClick={() => setShowPassword((s) => !s)}
              aria-label={showPassword ? 'Hide password' : 'Show password'}
              className="absolute top-1/2 right-2 -translate-y-1/2 cursor-pointer p-1 text-[#6B7280] hover:text-[#087C68]"
            >
              {showPassword ? <RiEyeOffLine className="h-4 w-4" /> : <RiEyeLine className="h-4 w-4" />}
            </button>
          </div>
        </div>
        <div>
          <label htmlFor="signup-confirm" className="mb-1 block text-xs font-bold text-[#202124]">
            Confirm Password
          </label>
          <div className="relative">
            <RiLockPasswordLine className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#9CA3AF]" aria-hidden="true" />
            <input
              id="signup-confirm"
              type={showPassword ? 'text' : 'password'}
              autoComplete="new-password"
              disabled={loading}
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="Re-enter password"
              className={`${inputBase} pr-3`}
            />
          </div>
        </div>
      </div>

      <label className="flex cursor-pointer items-start gap-2 pt-0.5 text-xs text-[#4B5563]">
        <input
          type="checkbox"
          checked={accepted}
          onChange={(e) => setAccepted(e.target.checked)}
          className="mt-0.5 h-4 w-4 rounded border-[#D1D5DB] accent-[#3C9F89]"
        />
        <span>
          I agree to the Hopkid <span className="font-semibold text-[#087C68]">Terms & Conditions</span> and{' '}
          <span className="font-semibold text-[#087C68]">Privacy Policy</span>.
        </span>
      </label>

      <button
        type="submit"
        disabled={loading}
        className="group flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#3C9F89] to-[#087C68] text-sm font-bold text-white shadow-md shadow-[#087C68]/20 transition-all hover:-translate-y-0.5 hover:shadow-lg active:translate-y-0 disabled:pointer-events-none disabled:opacity-60"
      >
        {loading ? (
          <>
            <RiLoader4Line className="h-4.5 w-4.5 animate-spin" aria-hidden="true" />
            <span>Creating account...</span>
          </>
        ) : (
          <>
            <span>Create Account</span>
            <RiArrowRightLine className="h-4.5 w-4.5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
          </>
        )}
      </button>
    </form>
  );
};
