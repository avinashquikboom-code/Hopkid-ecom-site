import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { HopkidIcon, type HopkidWebIconName } from '../components/HopkidIcon';
import { useStore } from '../context/StoreContext';

export const AccountPage: React.FC = () => {
  const {
    profile,
    orders,
    wishlist,
    addresses,
    isAuthenticated,
    logoutCustomer,
  } = useStore();
  const navigate = useNavigate();
  const [notice, setNotice] = useState<string | null>(null);

  useEffect(() => {
    document.title = 'My Account — Hopkid';
  }, []);

  const links: { label: string; to?: string; icon: HopkidWebIconName; info?: string }[] = [
    { label: `My Orders (${orders.length})`, to: '/orders', icon: 'orders' },
    { label: `My Wishlist (${wishlist.length})`, to: '/wishlist', icon: 'heart' },
    { label: `Saved Addresses (${addresses.length})`, to: '/checkout', icon: 'mapPin' },
    { label: 'Payment Methods', to: '/checkout', icon: 'card' },
    { label: 'Coupons & Offers', to: '/offers', icon: 'coupon' },
    {
      label: 'Notifications',
      icon: 'bell',
      info: 'Order & offer alerts are enabled.',
    },
    {
      label: 'Help & Support',
      icon: 'support',
      info: 'Hopkid Care: support@hopkid.in • +91 98765 43210',
    },
    {
      label: 'About Hopkid',
      icon: 'info',
      info: 'Hopkid by Little Laugh — Kids Fashion, Toys & Daily Essentials.',
    },
  ];

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-6 sm:px-6">
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-[#EBEBEB] bg-gradient-to-r from-[#EBF7F4] to-[#FFE4D4] p-6">
        <div className="flex items-center gap-4">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#3BA38B] text-xl font-extrabold text-white">
            PS
          </div>
          <div>
            <h1 className="text-xl font-extrabold text-[#242424]">
              {profile.name}
            </h1>
            <p className="text-sm font-semibold text-[#545454]">{profile.phone}</p>
            <p className="text-xs text-[#545454]">{profile.email}</p>
          </div>
        </div>

        {isAuthenticated ? (
          <button
            type="button"
            onClick={() => {
              logoutCustomer();
              navigate('/login');
            }}
            className="inline-flex items-center gap-2 rounded-xl border border-rose-200 bg-white px-4 py-2 text-xs font-bold text-rose-600 hover:bg-rose-50"
          >
            <HopkidIcon name="logout" className="h-4 w-4" />
            Logout
          </button>
        ) : (
          <Link
            to="/login"
            className="inline-flex items-center gap-2 rounded-xl bg-[#3BA38B] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#057A70]"
          >
            <HopkidIcon name="user" className="h-4 w-4" />
            Login / Sign Up
          </Link>
        )}
      </div>

      {notice && (
        <div className="rounded-2xl border border-[#EBEBEB] bg-[#EBF7F4] px-4 py-3 text-sm font-bold text-[#3BA38B]">
          {notice}
        </div>
      )}

      <div className="grid gap-2.5 md:grid-cols-2">
        {links.map((item) =>
          item.to ? (
            <Link
              key={item.label}
              to={item.to}
              className="flex items-center justify-between rounded-2xl border border-[#EBEBEB] bg-white p-4 transition-colors hover:border-[#3BA38B]"
            >
              <span className="flex items-center gap-3 text-sm font-bold text-[#242424]">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EBF7F4] text-[#3BA38B]">
                  <HopkidIcon name={item.icon} className="h-5 w-5" />
                </span>
                {item.label}
              </span>
              <HopkidIcon name="chevronRight" className="h-4 w-4 text-[#545454]" />
            </Link>
          ) : (
            <button
              key={item.label}
              type="button"
              onClick={() => setNotice(item.info ?? null)}
              className="flex items-center justify-between rounded-2xl border border-[#EBEBEB] bg-white p-4 text-left transition-colors hover:border-[#3BA38B]"
            >
              <span className="flex items-center gap-3 text-sm font-bold text-[#242424]">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EBF7F4] text-[#3BA38B]">
                  <HopkidIcon name={item.icon} className="h-5 w-5" />
                </span>
                {item.label}
              </span>
              <HopkidIcon name="chevronRight" className="h-4 w-4 text-[#545454]" />
            </button>
          )
        )}
      </div>
    </div>
  );
};
