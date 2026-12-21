import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { RiShieldCheckLine } from '@remixicon/react';
import { AuthBrandPanel } from '../components/auth/AuthBrandPanel';
import { AuthTabs, type AuthTabMode } from '../components/auth/AuthTabs';
import { ForgotPasswordForm } from '../components/auth/ForgotPasswordForm';
import { LanguageSelector } from '../components/auth/LanguageSelector';
import { LoginForm } from '../components/auth/LoginForm';
import { SignupForm } from '../components/auth/SignupForm';
import { SocialAuthButtons } from '../components/auth/SocialAuthButtons';
import { useStore } from '../context/StoreContext';
import { WEB_SESSION_EXPIRED_NOTICE_KEY } from '../services/apiClient';
import { registerWebCustomer } from '../services/storeService';

export const LoginPage: React.FC = () => {
  const navigate = useNavigate();
  const { loginCustomer } = useStore();

  const [mode, setMode] = useState<AuthTabMode | 'forgot'>('login');
  const [sessionNotice, setSessionNotice] = useState<string | null>(null);

  useEffect(() => {
    try {
      const notice = sessionStorage.getItem(WEB_SESSION_EXPIRED_NOTICE_KEY);
      if (notice) {
        setSessionNotice(notice);
        sessionStorage.removeItem(WEB_SESSION_EXPIRED_NOTICE_KEY);
      }
    } catch {
      // ignore
    }
  }, []);

  useEffect(() => {
    document.title =
      mode === 'signup'
        ? 'Create Account — Hopkid'
        : mode === 'forgot'
        ? 'Reset Password — Hopkid'
        : 'Login — Hopkid';
  }, [mode]);

  const handleLogin = async (identifier: string, password: string) => {
    const res = await loginCustomer(identifier, password);
    if (res.ok) navigate('/');
    return res;
  };

  const handleSignup = async (payload: {
    name: string;
    mobile: string;
    email: string;
    password: string;
  }) => {
    try {
      await registerWebCustomer({
        fullName: payload.name,
        email: payload.email,
        phone: payload.mobile,
        password: payload.password,
      });
      const loginRes = await loginCustomer(payload.email, payload.password);
      if (loginRes.ok) navigate('/');
      return loginRes;
    } catch (err) {
      return {
        ok: false,
        error: err instanceof Error ? err.message : 'Unable to create your account. Please try again.',
      };
    }
  };

  const activeTab: AuthTabMode = mode === 'signup' ? 'signup' : 'login';

  return (
    <div className="min-h-screen bg-[#F7FAF9]">
      <div className="grid min-h-screen grid-cols-1 lg:grid-cols-12">
        {/* Promotional Split Panel (bottom on mobile, left on desktop) */}
        <div className="order-2 lg:order-1 lg:col-span-5 xl:col-span-5">
          <AuthBrandPanel />
        </div>

        {/* Authentication Card Column (top on mobile, right on desktop) */}
        <main className="order-1 flex flex-col justify-between px-4 py-6 sm:px-8 lg:order-2 lg:col-span-7 lg:px-12 lg:py-8">
          <div className="flex items-center justify-between">
            <Link
              to="/"
              className="text-xs font-bold text-[#087C68] hover:underline"
            >
              ← Back to Store
            </Link>
            <LanguageSelector />
          </div>

          <div className="mx-auto my-8 w-full max-w-[440px]">
            <div className="animate-auth-card rounded-3xl border border-[#E5E7EB]/90 bg-white p-6 shadow-xl shadow-[#087C68]/5 sm:p-8">
              {/* Brand header inside card */}
              <div className="mb-5 text-center">
                <Link to="/" className="inline-block">
                  <img
                    src="/hopkid-wordmark.png"
                    alt="Hopkid"
                    className="mx-auto h-auto w-36"
                  />
                  <span className="mt-0.5 block text-[11px] font-bold text-[#6B7280]">
                    by Little Laugh
                  </span>
                </Link>
                {mode !== 'forgot' && (
                  <>
                    <h1 className="mt-3 font-brand text-2xl font-bold text-[#202124]">
                      {mode === 'signup' ? 'Join Hopkid Family' : 'Welcome Back'}
                    </h1>
                    <p className="mt-1 text-xs font-medium text-[#6B7280]">
                      {mode === 'signup'
                        ? 'Create your account for faster checkout and order tracking'
                        : 'Sign in to access your orders, wishlist and rewards'}
                    </p>
                  </>
                )}
              </div>

              {mode !== 'forgot' && (
                <div className="mb-5">
                  <AuthTabs active={activeTab} onChange={setMode} />
                </div>
              )}

              <div className="animate-auth-fade-in">
                {mode === 'login' && (
                  <>
                    <LoginForm
                      onSubmit={handleLogin}
                      onForgotPassword={() => setMode('forgot')}
                      sessionNotice={sessionNotice}
                    />
                    <SocialAuthButtons />
                    <p className="mt-5 text-center text-xs font-medium text-[#6B7280]">
                      Don&apos;t have an account?{' '}
                      <button
                        type="button"
                        onClick={() => setMode('signup')}
                        className="cursor-pointer font-bold text-[#087C68] hover:underline"
                      >
                        Sign Up
                      </button>
                    </p>
                  </>
                )}

                {mode === 'signup' && (
                  <>
                    <SignupForm onSubmit={handleSignup} />
                    <SocialAuthButtons />
                    <p className="mt-5 text-center text-xs font-medium text-[#6B7280]">
                      Already have an account?{' '}
                      <button
                        type="button"
                        onClick={() => setMode('login')}
                        className="cursor-pointer font-bold text-[#087C68] hover:underline"
                      >
                        Login
                      </button>
                    </p>
                  </>
                )}

                {mode === 'forgot' && (
                  <ForgotPasswordForm onBack={() => setMode('login')} />
                )}
              </div>

              <p className="mt-5 flex items-center justify-center gap-1.5 text-center text-[11px] font-medium text-[#6B7280]">
                <RiShieldCheckLine className="h-4 w-4 shrink-0 text-[#3C9F89]" aria-hidden="true" />
                Encrypted checkout &amp; secure customer authentication
              </p>
            </div>
          </div>

          <p className="text-center text-[11px] text-[#6B7280]">
            © {new Date().getFullYear()} Hopkid by Little Laugh. All rights reserved.
          </p>
        </main>
      </div>
    </div>
  );
};
