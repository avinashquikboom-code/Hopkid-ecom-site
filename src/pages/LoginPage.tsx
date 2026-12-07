import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { HopkidIcon } from '../components/HopkidIcon';
import { useStore } from '../context/StoreContext';

export const LoginPage: React.FC = () => {
  const navigate = useNavigate();
  const { loginCustomer, signupCustomer, loginSocial } = useStore();

  const [isSignup, setIsSignup] = useState(false);
  const [name, setName] = useState('');
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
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
    <div className="flex min-h-screen flex-col items-center justify-center bg-white px-6 py-10 sm:bg-[#F7F7F7]">
      <div className="w-full max-w-[390px] rounded-3xl bg-white sm:border sm:border-[#EBEBEB] sm:p-8 sm:shadow-sm">
        {/* Centered Hopkid Logo matching Reference */}
        <Link to="/" className="block text-center">
          <span className="text-[34px] font-extrabold tracking-tight text-[#3BA38B]">
            Hopkid
          </span>
          <span className="-mt-1 block text-xs font-bold text-[#545454]">
            by Little Laugh
          </span>
        </Link>

        {/* Pill Segmented Tabs: Active = Solid Purple Pill */}
        <div className="mt-7 grid grid-cols-2 rounded-full bg-[#EBF7F4] p-1">
          <button
            type="button"
            onClick={() => {
              setIsSignup(false);
              setError(null);
            }}
            className={`rounded-full py-2.5 text-sm font-bold transition-all ${
              !isSignup
                ? 'bg-[#3BA38B] text-white shadow-sm'
                : 'text-[#242424]'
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
            className={`rounded-full py-2.5 text-sm font-bold transition-all ${
              isSignup
                ? 'bg-[#3BA38B] text-white shadow-sm'
                : 'text-[#242424]'
            }`}
          >
            Sign Up
          </button>
        </div>

        {error && (
          <div className="mt-4 flex items-center gap-2 rounded-2xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-bold text-rose-700">
            <HopkidIcon name="error" className="h-4 w-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-6 space-y-3.5">
          {isSignup && (
            <div className="relative">
              <HopkidIcon
                name="user"
                className="pointer-events-none absolute top-1/2 left-4 h-4.5 w-4.5 -translate-y-1/2 text-[#545454]"
              />
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Full Name"
                className="h-12 w-full rounded-2xl border border-[#EBEBEB] bg-white pr-4 pl-11 text-sm font-medium text-[#242424] placeholder-[#545454] focus:border-[#3BA38B] focus:outline-none"
              />
            </div>
          )}

          <div className="relative">
            <HopkidIcon
              name="mail"
              className="pointer-events-none absolute top-1/2 left-4 h-4.5 w-4.5 -translate-y-1/2 text-[#545454]"
            />
            <input
              type="text"
              required
              value={identifier}
              onChange={(e) => setIdentifier(e.target.value)}
              placeholder="Mobile Number / Email"
              className="h-12 w-full rounded-2xl border border-[#EBEBEB] bg-white pr-4 pl-11 text-sm font-medium text-[#242424] placeholder-[#545454] focus:border-[#3BA38B] focus:outline-none"
            />
          </div>

          <div className="relative">
            <HopkidIcon
              name="lock"
              className="pointer-events-none absolute top-1/2 left-4 h-4.5 w-4.5 -translate-y-1/2 text-[#545454]"
            />
            <input
              type={showPassword ? 'text' : 'password'}
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Password"
              className="h-12 w-full rounded-2xl border border-[#EBEBEB] bg-white pr-11 pl-11 text-sm font-medium text-[#242424] placeholder-[#545454] focus:border-[#3BA38B] focus:outline-none"
            />
            <button
              type="button"
              onClick={() => setShowPassword((p) => !p)}
              aria-label={showPassword ? 'Hide password' : 'Show password'}
              className="absolute top-1/2 right-4 -translate-y-1/2 text-[#545454] hover:text-[#3BA38B]"
            >
              <HopkidIcon
                name={showPassword ? 'eyeOff' : 'eye'}
                className="h-4.5 w-4.5"
              />
            </button>
          </div>

          {!isSignup && (
            <div className="text-right">
              <button
                type="button"
                onClick={() =>
                  setError('Password reset link sent to your registered email.')
                }
                className="text-xs font-bold text-[#3BA38B] hover:underline"
              >
                Forgot Password?
              </button>
            </div>
          )}

          <button
            type="submit"
            className="mt-1 h-12 w-full rounded-full bg-gradient-to-r from-[#3BA38B] to-[#057A70] text-sm font-bold text-white shadow-md transition-opacity hover:opacity-95"
          >
            {isSignup ? 'Sign Up' : 'Login'}
          </button>
        </form>

        <div className="my-5 flex items-center gap-3">
          <div className="h-px flex-1 bg-[#EBEBEB]" />
          <span className="text-xs font-semibold text-[#545454]">or</span>
          <div className="h-px flex-1 bg-[#EBEBEB]" />
        </div>

        <div className="space-y-3">
          <button
            type="button"
            onClick={() => {
              loginSocial();
              navigate('/');
            }}
            className="flex h-12 w-full items-center justify-center gap-2.5 rounded-full border border-[#EBEBEB] bg-white text-sm font-bold text-[#242424] hover:bg-[#EBF7F4]/40"
          >
            <HopkidIcon name="google" className="h-5 w-5 text-[#3BA38B]" />
            Continue with Google
          </button>
          <button
            type="button"
            onClick={() => {
              loginSocial();
              navigate('/');
            }}
            className="flex h-12 w-full items-center justify-center gap-2.5 rounded-full border border-[#EBEBEB] bg-white text-sm font-bold text-[#242424] hover:bg-[#EBF7F4]/40"
          >
            <HopkidIcon name="apple" className="h-5 w-5 text-[#242424]" />
            Continue with Apple
          </button>
        </div>

        <p className="mt-7 text-center text-xs font-medium text-[#545454]">
          {isSignup ? 'Already have an account? ' : "Don't have an account? "}
          <button
            type="button"
            onClick={() => {
              setIsSignup((p) => !p);
              setError(null);
            }}
            className="font-extrabold text-[#3BA38B] hover:underline"
          >
            {isSignup ? 'Login' : 'Sign Up'}
          </button>
        </p>
      </div>
    </div>
  );
};
