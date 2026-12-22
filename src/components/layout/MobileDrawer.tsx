import React from 'react';
import { Link } from 'react-router-dom';
import { HopkidIcon } from '@/components/ui/HopkidIcon';

export const NAV_LINKS = [
  { label: 'Shop', to: '/shop' },
  { label: 'Boys', to: '/shop?category=boys' },
  { label: 'Girls', to: '/shop?category=girls' },
  { label: 'Baby', to: '/shop?category=baby' },
  { label: 'Toys', to: '/shop?category=toys' },
  { label: 'Accessories', to: '/shop?category=accessories' },
  { label: 'New Arrivals', to: '/shop?sort=newest' },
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
        className="fixed inset-0 bg-ink/45 backdrop-blur-[2px]"
        onClick={onClose}
      />
      <aside className="relative z-10 flex h-full w-72 flex-col justify-between bg-white p-5 shadow-2xl">
        <div>
          <div className="flex items-center justify-between border-b border-line pb-4">
            <Link
              to="/"
              onClick={onClose}
              className="flex items-center gap-2"
            >
              <img src="/hopkid-wordmark.png" alt="Hopkid" className="h-auto w-28" />
            </Link>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close menu"
              className="rounded-lg p-1.5 text-ink-muted hover:bg-mint"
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
                className="flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-bold text-ink hover:bg-mint hover:text-brand"
              >
                <span>{link.label}</span>
                <HopkidIcon name="chevronRight" className="h-4 w-4 text-ink-muted" />
              </Link>
            ))}
          </nav>
        </div>

        <div className="space-y-2 border-t border-line pt-4">
          <Link
            to="/account"
            onClick={onClose}
            className="flex items-center gap-2.5 rounded-xl bg-mint px-3.5 py-2.5 text-sm font-bold text-brand"
          >
            <HopkidIcon name="user" className="h-4 w-4" />
            My Account
          </Link>
          <Link
            to="/orders"
            onClick={onClose}
            className="flex items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-sm font-bold text-ink hover:bg-mint"
          >
            <HopkidIcon name="orders" className="h-4 w-4 text-brand" />
            My Orders
          </Link>
        </div>
      </aside>
    </div>
  );
};
