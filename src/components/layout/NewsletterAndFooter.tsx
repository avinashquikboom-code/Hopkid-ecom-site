import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { subscribeToNewsletter } from '@/features/newsletter/api';
import { HopkidIcon } from '@/components/ui/HopkidIcon';
import { ScrollReveal } from '@/components/ui/ScrollReveal';

export const NewsletterSection: React.FC = () => {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState('');

  const [submitting, setSubmitting] = useState(false);

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    const clean = email.trim();
    if (!clean || !clean.includes('@') || !clean.includes('.')) {
      setStatus('error');
      setMessage('Please enter a valid email address.');
      return;
    }
    if (submitting) return;
    setSubmitting(true);
    try {
      await subscribeToNewsletter(clean);
      setStatus('success');
      setMessage('Welcome to the Hopkid Little Style Loop!');
      setEmail('');
    } catch (err) {
      setStatus('error');
      setMessage(err instanceof Error ? err.message : 'Unable to subscribe right now.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="mx-auto max-w-[1440px] px-4 sm:px-6">
      <ScrollReveal animation="scale-up">
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-brand via-brand to-brand-dark p-7 text-white shadow-xl sm:p-12">
        <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-sunshine">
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
                className="flex-1 rounded-full bg-white px-5 py-3 text-sm font-semibold text-ink placeholder:text-ink-muted/70 focus:outline-none focus:ring-2 focus:ring-sunshine"
              />
              <button
                type="submit"
                disabled={submitting}
                className="rounded-full bg-sunshine px-6 py-3 text-sm font-extrabold text-ink shadow-sm transition-transform hover:scale-[1.02] active:scale-95 cursor-pointer"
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
  <footer className="mt-12 border-t border-line bg-white pt-12 pb-8 text-ink">
    <div className="mx-auto max-w-[1440px] px-4 sm:px-6">
      <ScrollReveal animation="fade-up">
      <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-12">
        {/* Brand */}
        <div className="lg:col-span-4 space-y-3">
          <Link to="/" className="inline-flex items-center gap-2.5">
            <img src="/hopkid-wordmark.png" alt="Hopkid" className="h-10 w-auto object-contain" />
          </Link>
          <p className="max-w-xs text-xs font-semibold leading-relaxed text-ink-muted">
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
                className="flex h-9 w-9 items-center justify-center rounded-full border border-line text-ink-muted transition-colors hover:border-brand hover:bg-mint hover:text-brand"
              >
                <HopkidIcon name={s.name} className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        {/* SHOP */}
        <div className="lg:col-span-2">
          <h3 className="text-xs font-extrabold uppercase tracking-wider text-brand-dark">Shop</h3>
          <ul className="mt-3 space-y-2 text-xs font-bold text-ink-muted">
            <li><Link to="/shop?category=boys" className="hover:text-brand">Boys</Link></li>
            <li><Link to="/shop?category=girls" className="hover:text-brand">Girls</Link></li>
            <li><Link to="/shop?category=baby" className="hover:text-brand">Baby</Link></li>
            <li><Link to="/shop?sort=newest" className="hover:text-brand">New Arrivals</Link></li>
            <li><Link to="/shop?sort=bestsellers" className="hover:text-brand">Bestsellers</Link></li>
            <li><Link to="/offers" className="hover:text-berry">Sale</Link></li>
          </ul>
        </div>

        {/* CUSTOMER SERVICE */}
        <div className="lg:col-span-3">
          <h3 className="text-xs font-extrabold uppercase tracking-wider text-brand-dark">Customer Service</h3>
          <ul className="mt-3 space-y-2 text-xs font-bold text-ink-muted">
            <li><Link to="/account" className="hover:text-brand">Contact Us</Link></li>
            <li><Link to="/offers" className="hover:text-brand">FAQs</Link></li>
            <li><Link to="/orders" className="hover:text-brand">Shipping Policy</Link></li>
            <li><Link to="/orders" className="hover:text-brand">Returns and Refunds</Link></li>
            <li><Link to="/orders" className="hover:text-brand">Track Order</Link></li>
            <li><Link to="/shop" className="hover:text-brand">Size Guide</Link></li>
          </ul>
        </div>

        {/* ABOUT */}
        <div className="lg:col-span-3">
          <h3 className="text-xs font-extrabold uppercase tracking-wider text-brand-dark">About</h3>
          <ul className="mt-3 space-y-2 text-xs font-bold text-ink-muted">
            <li><Link to="/categories" className="hover:text-brand">About Hopkid</Link></li>
            <li><Link to="/categories" className="hover:text-brand">Our Story</Link></li>
            <li><Link to="/account" className="hover:text-brand">Privacy Policy</Link></li>
            <li><Link to="/account" className="hover:text-brand">Terms and Conditions</Link></li>
          </ul>
          <div className="mt-4 flex flex-wrap items-center gap-2 text-[11px] font-bold text-ink-muted">
            <span className="inline-flex items-center gap-1 rounded-lg border border-line bg-surface px-2.5 py-1">
              <HopkidIcon name="card" className="h-3.5 w-3.5 text-brand" /> Cards
            </span>
            <span className="inline-flex items-center gap-1 rounded-lg border border-line bg-surface px-2.5 py-1">
              <HopkidIcon name="wallet" className="h-3.5 w-3.5 text-brand-dark" /> UPI
            </span>
            <span className="inline-flex items-center gap-1 rounded-lg border border-line bg-surface px-2.5 py-1">
              <HopkidIcon name="rupee" className="h-3.5 w-3.5 text-sunshine" /> COD
            </span>
          </div>
        </div>
      </div>
      </ScrollReveal>

      <div className="mt-10 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-6 text-xs font-semibold text-ink-muted">
        <p>© {new Date().getFullYear()} Hopkid Kids Fashion. All rights reserved.</p>
        <p className="inline-flex items-center gap-1.5">
          <HopkidIcon name="shield" className="h-4 w-4 text-brand" />
          100% Organic Cotton · Safe Payments · Easy 15-Day Returns
        </p>
      </div>
    </div>
  </footer>
);
