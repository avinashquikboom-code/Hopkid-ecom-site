import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { HopkidIcon } from '../HopkidIcon';
import { ScrollReveal } from '../common/ScrollReveal';

export const NewsletterSection: React.FC = () => {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState('');

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = email.trim();
    if (!clean || !clean.includes('@') || !clean.includes('.')) {
      setStatus('error');
      setMessage('Please enter a valid email address.');
      return;
    }
    setStatus('success');
    setMessage('Welcome to the Hopkid Little Style Loop! Check your inbox for 10% off.');
    setEmail('');
  };

  return (
    <section className="mx-auto max-w-[1440px] px-4 sm:px-6">
      <ScrollReveal animation="scale-up">
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#3BA38B] via-[#3AA08B] to-[#057A70] p-7 text-white shadow-xl sm:p-12">
        <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-[#FABF14]">
              <HopkidIcon name="ethnic" className="h-3.5 w-3.5" />
              Hopkid Style Club
            </span>
            <h2 className="mt-3 text-2xl font-extrabold tracking-tight sm:text-3xl">
              Stay in the Little Style Loop.
            </h2>
            <p className="mt-2 max-w-xl text-sm font-medium text-emerald-50/90">
              Discover new collections, special offers and little moments of inspiration.
            </p>
          </div>

          <div className="lg:col-span-5">
            <form onSubmit={handleSubscribe} className="flex flex-col gap-2.5 sm:flex-row">
              <input
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (status !== 'idle') setStatus('idle');
                }}
                placeholder="Enter your email address..."
                className="flex-1 rounded-full bg-white px-5 py-3 text-sm font-semibold text-[#242424] placeholder:text-[#545454]/70 focus:outline-none focus:ring-2 focus:ring-[#FABF14]"
              />
              <button
                type="submit"
                className="rounded-full bg-[#FABF14] px-6 py-3 text-sm font-extrabold text-[#242424] shadow-sm transition-transform hover:scale-[1.02] active:scale-95 cursor-pointer"
              >
                Subscribe
              </button>
            </form>
            {status !== 'idle' && (
              <p
                className={`mt-2.5 text-xs font-bold ${
                  status === 'success' ? 'text-[#F1F3CD]' : 'text-[#FFE4D4]'
                }`}
              >
                {message}
              </p>
            )}
          </div>
        </div>
      </div>
      </ScrollReveal>
    </section>
  );
};

export const Footer: React.FC = () => (
  <footer className="mt-12 border-t border-[#EBEBEB] bg-white pt-12 pb-8 text-[#242424]">
    <div className="mx-auto max-w-[1440px] px-4 sm:px-6">
      <ScrollReveal animation="fade-up">
      <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-12">
        {/* Brand */}
        <div className="lg:col-span-4 space-y-3">
          <Link to="/" className="inline-flex items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EBF7F4] text-[#3BA38B]">
              <HopkidIcon name="crown" className="h-5 w-5" />
            </div>
            <div>
              <span className="text-2xl font-extrabold tracking-tight text-[#3BA38B]">
                Hop<span className="text-[#057A70]">kid</span>
              </span>
              <p className="text-[10px] font-bold uppercase tracking-widest text-[#545454]">
                Every Moment is a Celebration
              </p>
            </div>
          </Link>
          <p className="max-w-xs text-xs font-semibold leading-relaxed text-[#545454]">
            Thoughtfully crafted kids fashion in 100% organic cotton and festive silhouettes for boys, girls, and little ones.
          </p>
          <div className="flex items-center gap-2 pt-1">
            {[
              { name: 'instagram' as const, label: 'Instagram' },
              { name: 'facebook' as const, label: 'Facebook' },
              { name: 'twitter' as const, label: 'X' },
            ].map((s) => (
              <a
                key={s.label}
                href={`#${s.label.toLowerCase()}`}
                aria-label={s.label}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#EBEBEB] text-[#545454] transition-colors hover:border-[#3BA38B] hover:bg-[#EBF7F4] hover:text-[#3BA38B]"
              >
                <HopkidIcon name={s.name} className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        {/* SHOP */}
        <div className="lg:col-span-2">
          <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#057A70]">Shop</h3>
          <ul className="mt-3 space-y-2 text-xs font-bold text-[#545454]">
            <li><Link to="/shop?category=boys" className="hover:text-[#3BA38B]">Boys</Link></li>
            <li><Link to="/shop?category=girls" className="hover:text-[#3BA38B]">Girls</Link></li>
            <li><Link to="/shop?category=baby" className="hover:text-[#3BA38B]">Baby</Link></li>
            <li><Link to="/shop?sort=newest" className="hover:text-[#3BA38B]">New Arrivals</Link></li>
            <li><Link to="/shop?sort=bestsellers" className="hover:text-[#3BA38B]">Bestsellers</Link></li>
            <li><Link to="/offers" className="hover:text-[#A7144C]">Sale</Link></li>
          </ul>
        </div>

        {/* CUSTOMER SERVICE */}
        <div className="lg:col-span-3">
          <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#057A70]">Customer Service</h3>
          <ul className="mt-3 space-y-2 text-xs font-bold text-[#545454]">
            <li><Link to="/account" className="hover:text-[#3BA38B]">Contact Us</Link></li>
            <li><Link to="/offers" className="hover:text-[#3BA38B]">FAQs</Link></li>
            <li><Link to="/orders" className="hover:text-[#3BA38B]">Shipping Policy</Link></li>
            <li><Link to="/orders" className="hover:text-[#3BA38B]">Returns and Refunds</Link></li>
            <li><Link to="/orders" className="hover:text-[#3BA38B]">Track Order</Link></li>
            <li><Link to="/shop" className="hover:text-[#3BA38B]">Size Guide</Link></li>
          </ul>
        </div>

        {/* ABOUT */}
        <div className="lg:col-span-3">
          <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#057A70]">About</h3>
          <ul className="mt-3 space-y-2 text-xs font-bold text-[#545454]">
            <li><Link to="/categories" className="hover:text-[#3BA38B]">About Hopkid</Link></li>
            <li><Link to="/categories" className="hover:text-[#3BA38B]">Our Story</Link></li>
            <li><Link to="/account" className="hover:text-[#3BA38B]">Privacy Policy</Link></li>
            <li><Link to="/account" className="hover:text-[#3BA38B]">Terms and Conditions</Link></li>
          </ul>
          <div className="mt-4 flex flex-wrap items-center gap-2 text-[11px] font-bold text-[#545454]">
            <span className="inline-flex items-center gap-1 rounded-lg border border-[#EBEBEB] bg-[#F8F8F8] px-2.5 py-1">
              <HopkidIcon name="card" className="h-3.5 w-3.5 text-[#3BA38B]" /> Cards
            </span>
            <span className="inline-flex items-center gap-1 rounded-lg border border-[#EBEBEB] bg-[#F8F8F8] px-2.5 py-1">
              <HopkidIcon name="wallet" className="h-3.5 w-3.5 text-[#057A70]" /> UPI
            </span>
            <span className="inline-flex items-center gap-1 rounded-lg border border-[#EBEBEB] bg-[#F8F8F8] px-2.5 py-1">
              <HopkidIcon name="rupee" className="h-3.5 w-3.5 text-[#FABF14]" /> COD
            </span>
          </div>
        </div>
      </div>
      </ScrollReveal>

      <div className="mt-10 flex flex-wrap items-center justify-between gap-3 border-t border-[#EBEBEB] pt-6 text-xs font-semibold text-[#545454]">
        <p>© {new Date().getFullYear()} Hopkid Kids Fashion. All rights reserved.</p>
        <p className="inline-flex items-center gap-1.5">
          <HopkidIcon name="shield" className="h-4 w-4 text-[#3BA38B]" />
          100% Organic Cotton · Safe Payments · Easy 15-Day Returns
        </p>
      </div>
    </div>
  </footer>
);
