import React from 'react';
import { Link } from 'react-router-dom';
import { HopkidIcon } from '../HopkidIcon';

export const NAV_LINKS = [
  { label: 'Shop', to: '/shop' },
  { label: 'Boys', to: '/shop?category=boys' },
  { label: 'Girls', to: '/shop?category=girls' },
  { label: 'Baby', to: '/shop?category=baby' },
  { label: 'Toys', to: '/shop?category=toys' },
  { label: 'Accessories', to: '/shop?category=accessories' },
  { label: 'New Arrivals', to: '/shop?tag=new' },
  { label: 'Offers', to: '/offers' },
];

export const MobileDrawer: React.FC<{
  open: boolean;
  onClose: () => void;
}> = ({ open, onClose }) => {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex lg:hidden">
      <div
        className="fixed inset-0 bg-[#242424]/45 backdrop-blur-[2px]"
        onClick={onClose}
      />
      <aside className="relative z-10 flex h-full w-72 flex-col justify-between bg-white p-5 shadow-2xl">
        <div>
          <div className="flex items-center justify-between border-b border-[#EBEBEB] pb-4">
            <Link
              to="/"
              onClick={onClose}
              className="flex items-center gap-2"
            >
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#EBF7F4] text-[#3BA38B]">
                <HopkidIcon name="crown" className="h-5 w-5" />
              </div>
              <span className="text-xl font-extrabold text-[#3BA38B]">
                Hopkid
              </span>
            </Link>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close menu"
              className="rounded-lg p-1.5 text-[#545454] hover:bg-[#EBF7F4]"
            >
              <HopkidIcon name="close" className="h-5 w-5" />
            </button>
          </div>

          <nav className="mt-4 space-y-1">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.label}
                to={link.to}
                onClick={onClose}
                className="flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-bold text-[#242424] hover:bg-[#EBF7F4] hover:text-[#3BA38B]"
              >
                <span>{link.label}</span>
                <HopkidIcon name="chevronRight" className="h-4 w-4 text-[#545454]" />
              </Link>
            ))}
          </nav>
        </div>

        <div className="space-y-2 border-t border-[#EBEBEB] pt-4">
          <Link
            to="/account"
            onClick={onClose}
            className="flex items-center gap-2.5 rounded-xl bg-[#EBF7F4] px-3.5 py-2.5 text-sm font-bold text-[#3BA38B]"
          >
            <HopkidIcon name="user" className="h-4 w-4" />
            My Account
          </Link>
          <Link
            to="/orders"
            onClick={onClose}
            className="flex items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-sm font-bold text-[#242424] hover:bg-[#EBF7F4]"
          >
            <HopkidIcon name="orders" className="h-4 w-4 text-[#3BA38B]" />
            My Orders
          </Link>
        </div>
      </aside>
    </div>
  );
};
