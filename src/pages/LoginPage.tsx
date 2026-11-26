import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { HopkidIcon } from '../components/HopkidIcon';
import { PrimaryButton } from '../components/common/UIPrimitives';
import { useStore } from '../context/StoreContext';

export const LoginPage: React.FC = () => {
  const navigate = useNavigate();
  const { loginCustomer, signupCustomer, loginSocial } = useStore();

  const [isSignup, setIsSignup] = useState(false);
  const [name, setName] = useState('');
  const [identifier, setIdentifier] = useState('priya.sharma@hopkid.in');
  const [password, setPassword] = useState('hopkid123');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    document.title = isSignup ? 'Sign Up — Hopkid' : 'Login — Hopkid';
  }, [isSignup]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    const res = isSignup
      ? signupCustomer(name, identifier, password)
      : loginCustomer(identifier, password);
    if (!res.ok) {
      setError(res.error ?? 'Authentication failed.');
      return;
    }
    navigate('/');
  };

  return (
    <div className="mx-auto max-w-md px-4 py-10 sm:px-6">
      <div className="rounded-3xl border border-[#E8E5EF] bg-white p-6 shadow-sm sm:p-8">
        {/* Hopkid Logo */}
        <div className="text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#F4EAFE] text-[#6A0DAD]">
            <HopkidIcon name="crown" className="h-6 w-6" />
          </div>
          <h1 className="mt-3 text-2xl font-extrabold text-[#6A0DAD]">Hopkid</h1>
          <p className="mt-1 text-xs font-medium text-[#6B7280]">
            Welcome back to happy kids shopping
          </p>
        </div>

        {/* Login / Sign Up Tabs */}
        <div className="mt-6 grid grid-cols-2 rounded-2xl bg-[#F4EAFE] p-1">
          <button
            type="button"
            onClick={() => {
              setIsSignup(false);
              setError(null);
            }}
            className={`rounded-xl py-2.5 text-xs font-bold transition-all ${
              !isSignup
                ? 'bg-white text-[#6A0DAD] shadow-2xs'
                : 'text-[#6B7280]'
            }`}
          >
            Login
          </button>
          <button
            type="button"
            onClick={() => {
              setIsSignup(true);
              setError(null);
            }}
            className={`rounded-xl py-2.5 text-xs font-bold transition-all ${
              isSignup
                ? 'bg-white text-[#6A0DAD] shadow-2xs'
                : 'text-[#6B7280]'
            }`}
          >
            Sign Up
          </button>
        </div>

        {error && (
          <div className="mt-4 flex items-center gap-2 rounded-xl border border-rose-200 bg-rose-50 px-3 py-2.5 text-xs font-bold text-rose-700">
            <HopkidIcon name="error" className="h-4 w-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          {isSignup && (
            <div>
              <label className="mb-1 block text-xs font-bold text-[#171322]">
                Full Name
              </label>
              <div className="relative">
                <HopkidIcon
                  name="user"
                  className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#6B7280]"
                />
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your full name"
                  className="h-11 w-full rounded-xl border border-[#E8E5EF] pr-4 pl-10 text-sm focus:border-[#6A0DAD] focus:outline-none"
                />
              </div>
            </div>
          )}

          <div>
            <label className="mb-1 block text-xs font-bold text-[#171322]">
              Mobile Number / Email
            </label>
            <div className="relative">
              <HopkidIcon
                name="mail"
                className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#6B7280]"
              />
              <input
                type="text"
                required
                value={identifier}
                onChange={(e) => setIdentifier(e.target.value)}
                placeholder="Mobile or email"
                className="h-11 w-full rounded-xl border border-[#E8E5EF] pr-4 pl-10 text-sm focus:border-[#6A0DAD] focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="mb-1 block text-xs font-bold text-[#171322]">
              Password
            </label>
            <div className="relative">
              <HopkidIcon
                name="lock"
                className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#6B7280]"
              />
              <input
                type={showPassword ? 'text' : 'password'}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password"
                className="h-11 w-full rounded-xl border border-[#E8E5EF] pr-11 pl-10 text-sm focus:border-[#6A0DAD] focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setShowPassword((p) => !p)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                className="absolute top-1/2 right-3 -translate-y-1/2 text-[#6B7280] hover:text-[#6A0DAD]"
              >
                <HopkidIcon
                  name={showPassword ? 'eyeOff' : 'eye'}
                  className="h-4 w-4"
                />
              </button>
            </div>
          </div>

          {!isSignup && (
            <div className="text-right">
              <button
                type="button"
                onClick={() =>
                  setError('Password reset link sent to your registered email.')
                }
                className="text-xs font-bold text-[#6A0DAD] hover:underline"
              >
                Forgot Password?
              </button>
            </div>
          )}

          <PrimaryButton type="submit" className="w-full">
            {isSignup ? 'Create Account' : 'Login'}
          </PrimaryButton>
        </form>

        <div className="my-5 flex items-center gap-3">
          <div className="h-px flex-1 bg-[#E8E5EF]" />
          <span className="text-[11px] font-bold text-[#6B7280]">OR</span>
          <div className="h-px flex-1 bg-[#E8E5EF]" />
        </div>

        <div className="space-y-2.5">
          <button
            type="button"
            onClick={() => {
              loginSocial();
              navigate('/');
            }}
            className="flex h-11 w-full items-center justify-center gap-2 rounded-xl border border-[#E8E5EF] text-xs font-bold text-[#171322] hover:bg-[#F4EAFE]/50"
          >
            <HopkidIcon name="google" className="h-4 w-4 text-[#6A0DAD]" />
            Continue with Google
          </button>
          <button
            type="button"
            onClick={() => {
              loginSocial();
              navigate('/');
            }}
            className="flex h-11 w-full items-center justify-center gap-2 rounded-xl border border-[#E8E5EF] text-xs font-bold text-[#171322] hover:bg-[#F4EAFE]/50"
          >
            <HopkidIcon name="apple" className="h-4 w-4 text-[#171322]" />
            Continue with Apple
          </button>
        </div>
      </div>
    </div>
  );
};
