import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useStore } from '../../context/StoreContext';
import { HopkidIcon } from '../HopkidIcon';
import { MobileDrawer } from './MobileDrawer';
import { SearchBar } from './SearchBar';

const PREMIUM_NAV_LINKS = [
  { label: 'New Arrivals', to: '/shop?sort=newest' },
  { label: 'Boys', to: '/shop?category=boys' },
  { label: 'Girls', to: '/shop?category=girls' },
  { label: 'Baby', to: '/shop?category=baby' },
  { label: 'Collections', to: '/categories' },
  { label: 'Sale', to: '/offers' },
];

export const EcommerceHeader: React.FC = () => {
  const { cartCount, wishlist } = useStore();
  const { pathname } = useLocation();
  const [drawerOpen, setDrawerOpen] = useState(false);

  return (
    <>
      <div className="hidden bg-gradient-to-r from-[#3BA38B] to-[#057A70] px-4 py-1.5 text-center text-xs font-bold tracking-wide text-white sm:block">
        Little styles, big smiles! Complimentary shipping on orders above ₹999.
      </div>

      <header className="sticky top-0 z-40 border-b border-[#EBEBEB]/80 bg-white/85 backdrop-blur-xl transition-all">
        <div className="mx-auto max-w-[1440px] px-4 py-2.5 sm:px-6">
          <div className="flex items-center justify-between gap-3">
            {/* Mobile Hamburger + Logo */}
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => setDrawerOpen(true)}
                aria-label="Open menu"
                className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#EBEBEB] text-[#242424] hover:bg-[#EBF7F4] lg:hidden"
              >
                <HopkidIcon name="menu" className="h-5 w-5" />
              </button>

              <Link to="/" className="flex items-center gap-2.5 group">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#EBF7F4] text-[#3BA38B] transition-transform group-hover:scale-105 sm:h-10 sm:w-10">
                  <HopkidIcon name="crown" className="h-5 w-5" />
                </div>
                <div className="leading-tight">
                  <span className="text-xl font-extrabold tracking-tight text-[#3BA38B] sm:text-2xl">
                    Hop<span className="text-[#057A70]">kid</span>
                  </span>
                  <span className="block text-[9px] font-bold uppercase tracking-widest text-[#545454] sm:text-[10px]">
                    Kids Fashion Studio
                  </span>
                </div>
              </Link>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden items-center gap-1 lg:flex">
              {PREMIUM_NAV_LINKS.map((link) => {
                const isActive = pathname === link.to;
                return (
                  <Link
                    key={link.label}
                    to={link.to}
                    className={`rounded-full px-3.5 py-1.5 text-[13px] font-bold transition-all whitespace-nowrap ${
                      isActive
                        ? 'bg-[#EBF7F4] text-[#057A70]'
                        : link.label === 'Sale'
                        ? 'text-[#A7144C] hover:bg-[#FFE4D4]'
                        : 'text-[#242424] hover:bg-[#EBF7F4] hover:text-[#057A70]'
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </nav>

            {/* Search + Actions */}
            <div className="flex items-center gap-2 sm:gap-2.5">
              <SearchBar className="hidden w-52 xl:w-64 lg:block" />

              <Link
                to="/search"
                aria-label="Search"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#EBEBEB] text-[#242424] hover:bg-[#EBF7F4] hover:text-[#3BA38B] lg:hidden"
              >
                <HopkidIcon name="search" className="h-4.5 w-4.5" />
              </Link>

              <Link
                to="/account"
                aria-label="My Account"
                className="hidden sm:flex h-10 w-10 items-center justify-center rounded-full border border-[#EBEBEB] text-[#242424] transition-colors hover:border-[#3BA38B] hover:bg-[#EBF7F4] hover:text-[#3BA38B]"
              >
                <HopkidIcon name="user" active={pathname === '/account'} className="h-5 w-5" />
              </Link>

              <Link
                to="/wishlist"
                aria-label="Wishlist"
                className="relative flex h-9 w-9 items-center justify-center rounded-full border border-[#EBEBEB] text-[#242424] transition-colors hover:border-[#3BA38B] hover:bg-[#EBF7F4] hover:text-[#3BA38B] sm:h-10 sm:w-10"
              >
                <HopkidIcon
                  name="heart"
                  active={wishlist.length > 0}
                  className={`h-4.5 w-4.5 sm:h-5 sm:w-5 ${wishlist.length > 0 ? 'text-[#A7144C]' : ''}`}
                />
                {wishlist.length > 0 && (
                  <span className="absolute -right-1 -top-1 flex h-4.5 min-w-4.5 items-center justify-center rounded-full bg-[#A7144C] px-1 text-[10px] font-extrabold text-white">
                    {wishlist.length}
                  </span>
                )}
              </Link>

              <Link
                to="/cart"
                aria-label="Shopping Bag"
                className="relative flex h-9 items-center gap-1.5 rounded-full bg-[#3BA38B] px-3 text-xs font-extrabold text-white shadow-xs transition-all hover:bg-[#057A70] sm:h-10 sm:px-4"
              >
                <HopkidIcon name="cart" active className="h-4 w-4 sm:h-4.5 sm:w-4.5" />
                <span className="hidden sm:inline">Bag</span>
                <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-[#FABF14] px-1 text-[11px] font-extrabold text-[#242424]">
                  {cartCount}
                </span>
              </Link>
            </div>
          </div>
        </div>
      </header>

      <MobileDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} />
    </>
  );
};
