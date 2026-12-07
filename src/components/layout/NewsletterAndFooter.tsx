import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { HopkidIcon } from '../HopkidIcon';

export const NewsletterSection: React.FC = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <section className="mx-auto max-w-[1440px] px-4 sm:px-6">
      <div className="rounded-3xl border border-[#EBEBEB] bg-gradient-to-r from-[#EBF7F4] via-[#F3FAF8] to-[#FFE4D4] p-6 sm:p-10">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-2xl font-extrabold text-[#242424] sm:text-3xl">
            Join the Hopkid Celebration Club
          </h2>
          <p className="mt-2 text-sm font-medium text-[#545454]">
            Get early access to new kids collections, festive coupons, and parenting style guides.
          </p>
          {subscribed ? (
            <p className="mt-4 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-bold text-[#22C55E]">
              <HopkidIcon name="checkCircle" className="h-5 w-5" />
              Welcome to Hopkid! Check your inbox for WELCOME10.
            </p>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="mt-5 flex flex-col gap-3 sm:flex-row"
            >
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                className="h-12 flex-1 rounded-xl border border-[#EBEBEB] bg-white px-4 text-sm focus:border-[#3BA38B] focus:outline-none"
              />
              <button
                type="submit"
                className="h-12 rounded-xl bg-[#3BA38B] px-6 text-sm font-bold text-white shadow-sm hover:bg-[#057A70]"
              >
                Subscribe
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};

export const Footer: React.FC = () => (
  <footer className="mt-14 border-t border-[#EBEBEB] bg-white">
    <div className="mx-auto grid max-w-[1440px] gap-8 px-4 py-12 sm:grid-cols-2 sm:px-6 lg:grid-cols-4">
      <div>
        <div className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#EBF7F4] text-[#3BA38B]">
            <HopkidIcon name="crown" className="h-5 w-5" />
          </div>
          <span className="text-xl font-extrabold text-[#3BA38B]">Hopkid</span>
        </div>
        <p className="mt-3 text-sm text-[#545454] leading-relaxed">
          Colorful, soft, and playful kids fashion, toys, and daily essentials designed for every little moment.
        </p>
        <div className="mt-4 flex items-center gap-3 text-[#3BA38B]">
          <a href="#instagram" aria-label="Instagram" className="rounded-lg bg-[#EBF7F4] p-2">
            <HopkidIcon name="instagram" className="h-4 w-4" />
          </a>
          <a href="#facebook" aria-label="Facebook" className="rounded-lg bg-[#EBF7F4] p-2">
            <HopkidIcon name="facebook" className="h-4 w-4" />
          </a>
          <a href="#twitter" aria-label="Twitter" className="rounded-lg bg-[#EBF7F4] p-2">
            <HopkidIcon name="twitter" className="h-4 w-4" />
          </a>
        </div>
      </div>

      <div>
        <h3 className="text-sm font-extrabold text-[#242424]">Shop</h3>
        <ul className="mt-3 space-y-2 text-sm text-[#545454]">
          <li><Link to="/shop?category=boys" className="hover:text-[#3BA38B]">Boys Collection</Link></li>
          <li><Link to="/shop?category=girls" className="hover:text-[#3BA38B]">Girls Collection</Link></li>
          <li><Link to="/shop?category=baby" className="hover:text-[#3BA38B]">Baby & Newborn</Link></li>
          <li><Link to="/shop?category=toys" className="hover:text-[#3BA38B]">Toys & Games</Link></li>
        </ul>
      </div>

      <div>
        <h3 className="text-sm font-extrabold text-[#242424]">Customer Care</h3>
        <ul className="mt-3 space-y-2 text-sm text-[#545454]">
          <li><Link to="/orders" className="hover:text-[#3BA38B]">Track Your Order</Link></li>
          <li><Link to="/offers" className="hover:text-[#3BA38B]">Offers & Coupons</Link></li>
          <li><Link to="/account" className="hover:text-[#3BA38B]">Returns & Exchanges</Link></li>
          <li><Link to="/account" className="hover:text-[#3BA38B]">Shipping Information</Link></li>
        </ul>
      </div>

      <div>
        <h3 className="text-sm font-extrabold text-[#242424]">Hopkid</h3>
        <ul className="mt-3 space-y-2 text-sm text-[#545454]">
          <li><Link to="/account" className="hover:text-[#3BA38B]">About Hopkid</Link></li>
          <li><Link to="/account" className="hover:text-[#3BA38B]">Privacy Policy</Link></li>
          <li><Link to="/account" className="hover:text-[#3BA38B]">Terms & Conditions</Link></li>
          <li className="font-semibold text-[#3BA38B]">support@hopkid.in</li>
        </ul>
      </div>
    </div>

    <div className="border-t border-[#EBEBEB] px-4 py-4 text-center text-xs font-medium text-[#545454]">
      © 2026 Hopkid by Little Laugh. All rights reserved.
    </div>
  </footer>
);
