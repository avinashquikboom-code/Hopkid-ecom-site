import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useStore } from '../../context/StoreContext';
import { HopkidIcon } from '../HopkidIcon';
import { MobileDrawer, NAV_LINKS } from './MobileDrawer';
import { SearchBar } from './SearchBar';

export const EcommerceHeader: React.FC = () => {
  const { cartCount, wishlist } = useStore();
  const [drawerOpen, setDrawerOpen] = useState(false);

  return (
    <>
      {/* Promo Strip (Desktop & Tablet) */}
      <div className="hidden bg-gradient-to-r from-[#6A0DAD] to-[#4B087E] px-4 py-2 text-center text-xs font-bold text-white sm:block">
        Little styles, big smiles! Free shipping on eligible orders above ₹999.
      </div>

      <header className="sticky top-0 z-30 border-b border-[#E8E5EF] bg-white/95 backdrop-blur-md">
        <div className="mx-auto max-w-[1440px] px-4 py-2.5 sm:px-6">
          <div className="flex items-center justify-between gap-3">
            {/* Mobile Hamburger + Logo */}
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => setDrawerOpen(true)}
                aria-label="Open menu"
                className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#E8E5EF] text-[#171322] lg:hidden"
              >
                <HopkidIcon name="menu" className="h-5 w-5" />
              </button>

              <Link to="/" className="flex items-center gap-2">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#F4EAFE] text-[#6A0DAD] sm:h-10 sm:w-10">
                  <HopkidIcon name="crown" className="h-5 w-5" />
                </div>
                <div className="leading-tight">
                  <span className="text-xl font-extrabold tracking-tight text-[#6A0DAD] sm:text-2xl">
                    Hopkid
                  </span>
                  <span className="block text-[9px] font-bold tracking-wider text-[#6B7280] sm:text-[10px]">
                    by Little Laugh
                  </span>
                </div>
              </Link>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden items-center gap-1 xl:gap-2 lg:flex">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.label}
                  to={link.to}
                  className="rounded-xl px-2.5 py-2 text-[13px] font-bold text-[#171322] transition-colors hover:bg-[#F4EAFE] hover:text-[#6A0DAD] whitespace-nowrap"
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            {/* Search (Desktop) + Actions */}
            <div className="flex items-center gap-2 sm:gap-3">
              <SearchBar className="hidden w-56 xl:w-64 lg:block" />

              <Link
                to="/offers"
                aria-label="Notifications and Offers"
                className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#E8E5EF] text-[#171322] hover:bg-[#F4EAFE] hover:text-[#6A0DAD] lg:hidden"
              >
                <HopkidIcon name="bell" className="h-4.5 w-4.5" />
              </Link>

              <Link
                to="/account"
                aria-label="My Account"
                className="hidden sm:flex h-10 w-10 items-center justify-center rounded-xl border border-[#E8E5EF] text-[#171322] hover:bg-[#F4EAFE] hover:text-[#6A0DAD]"
              >
                <HopkidIcon name="user" className="h-5 w-5" />
              </Link>

              <Link
                to="/wishlist"
                aria-label="Wishlist"
                className="relative flex h-9 w-9 items-center justify-center rounded-xl border border-[#E8E5EF] text-[#171322] hover:bg-[#F4EAFE] hover:text-[#6A0DAD] sm:h-10 sm:w-10"
              >
                <HopkidIcon
                  name="heart"
                  active={wishlist.length > 0}
                  className={`h-4.5 w-4.5 sm:h-5 sm:w-5 ${
                    wishlist.length > 0 ? 'text-[#6A0DAD]' : ''
                  }`}
                />
                {wishlist.length > 0 && (
                  <span className="absolute -top-1.5 -right-1.5 flex h-4.5 min-w-[18px] items-center justify-center rounded-full bg-[#EC4899] px-1 text-[10px] font-extrabold text-white">
                    {wishlist.length}
                  </span>
                )}
              </Link>

              <Link
                to="/cart"
                className="relative inline-flex h-9 items-center gap-1.5 rounded-xl bg-[#6A0DAD] px-3 text-xs font-bold text-white shadow-xs hover:bg-[#4B087E] sm:h-10 sm:px-4 sm:text-sm"
              >
                <HopkidIcon name="cart" className="h-4 w-4" />
                <span className="hidden sm:inline">Cart</span>
                <span className="rounded-full bg-white/20 px-1.5 py-0.5 text-[10px] font-extrabold">
                  {cartCount}
                </span>
              </Link>
            </div>
          </div>

          {/* Always-visible Mobile Search Bar matching Reference Home Screen */}
          <div className="mt-2.5 lg:hidden">
            <SearchBar />
          </div>
        </div>
      </header>

      <MobileDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} />
    </>
  );
};
