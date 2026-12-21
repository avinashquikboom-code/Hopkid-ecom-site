import React, { useState } from 'react';
import {
  RiArrowRightLine,
  RiErrorWarningLine,
  RiEyeLine,
  RiEyeOffLine,
  RiLoader4Line,
  RiLockPasswordLine,
  RiUser3Line,
} from '@remixicon/react';

interface LoginFormProps {
  onSubmit: (identifier: string, password: string) => Promise<{ ok: boolean; error?: string }>;
  onForgotPassword: () => void;
  sessionNotice?: string | null;
}

const inputBase =
  'h-12 w-full rounded-xl border bg-white pl-11 text-sm font-medium text-[#202124] placeholder:text-[#9CA3AF] transition-[border-color,box-shadow] duration-200 focus:border-[#3C9F89] focus:ring-3 focus:ring-[#3C9F89]/18 focus:outline-none disabled:bg-[#F7FAF9]';

export const LoginForm: React.FC<LoginFormProps> = ({
  onSubmit,
  onForgotPassword,
  sessionNotice,
}) => {
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (loading) return;
    setError(null);

    const idVal = identifier.trim();
    if (!idVal) {
      setError('Please enter your mobile number or email address.');
      return;
    }
    if (idVal.includes('@') && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(idVal)) {
      setError('Please enter a valid email address.');
      return;
    }
    if (!idVal.includes('@') && idVal.replace(/\D/g, '').length < 10) {
      setError('Please enter a valid email or 10-digit mobile number.');
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }

    setLoading(true);
    try {
      const res = await onSubmit(idVal, password);
      if (!res.ok) setError(res.error || 'Invalid credentials. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      {sessionNotice && !error && (
        <div
          role="status"
          className="flex items-start gap-2 rounded-xl border border-amber-200 bg-amber-50 px-3.5 py-2.5 text-xs font-semibold text-amber-800"
        >
          <RiErrorWarningLine className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{sessionNotice}</span>
        </div>
      )}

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
        <label htmlFor="login-identifier" className="mb-1.5 block text-xs font-bold text-[#202124]">
          Mobile Number / Email
        </label>
        <div className="relative">
          <RiUser3Line className="pointer-events-none absolute top-1/2 left-3.5 h-4.5 w-4.5 -translate-y-1/2 text-[#9CA3AF]" aria-hidden="true" />
          <input
            id="login-identifier"
            type="text"
            autoComplete="username"
            autoCapitalize="none"
            spellCheck={false}
            disabled={loading}
            value={identifier}
            onChange={(e) => {
              setIdentifier(e.target.value);
              if (error) setError(null);
            }}
            placeholder="Enter mobile number or email"
            className={`${inputBase} border-[#E5E7EB] pr-4`}
          />
        </div>
      </div>

      <div>
        <label htmlFor="login-password" className="mb-1.5 block text-xs font-bold text-[#202124]">
          Password
        </label>
        <div className="relative">
          <RiLockPasswordLine className="pointer-events-none absolute top-1/2 left-3.5 h-4.5 w-4.5 -translate-y-1/2 text-[#9CA3AF]" aria-hidden="true" />
          <input
            id="login-password"
            type={showPassword ? 'text' : 'password'}
            autoComplete="current-password"
            disabled={loading}
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              if (error) setError(null);
            }}
            placeholder="Enter your password"
            className={`${inputBase} border-[#E5E7EB] pr-11`}
          />
          <button
            type="button"
            onClick={() => setShowPassword((s) => !s)}
            aria-label={showPassword ? 'Hide password' : 'Show password'}
            className="absolute top-1/2 right-3 -translate-y-1/2 cursor-pointer rounded-lg p-1.5 text-[#6B7280] transition-colors hover:bg-[#E8F5F1] hover:text-[#087C68]"
          >
            {showPassword ? <RiEyeOffLine className="h-4 w-4" /> : <RiEyeLine className="h-4 w-4" />}
          </button>
        </div>
        <div className="mt-1.5 text-right">
          <button
            type="button"
            onClick={onForgotPassword}
            className="cursor-pointer text-xs font-bold text-[#087C68] hover:underline"
          >
            Forgot Password?
          </button>
        </div>
      </div>

      <button
        type="submit"
        disabled={loading}
        className="group flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#3C9F89] to-[#087C68] text-sm font-bold text-white shadow-md shadow-[#087C68]/20 transition-all hover:-translate-y-0.5 hover:shadow-lg active:translate-y-0 disabled:pointer-events-none disabled:opacity-60"
      >
        {loading ? (
          <>
            <RiLoader4Line className="h-4.5 w-4.5 animate-spin" aria-hidden="true" />
            <span>Signing in...</span>
          </>
        ) : (
          <>
            <span>Login</span>
            <RiArrowRightLine className="h-4.5 w-4.5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
          </>
        )}
      </button>
    </form>
  );
};
