import React from 'react';
import { NavLink } from 'react-router-dom';
import { useStore } from '../../context/StoreContext';
import { HopkidIcon, type HopkidWebIconName } from '../HopkidIcon';

const TABS: { label: string; to: string; icon: HopkidWebIconName; end?: boolean }[] = [
  { label: 'Home', to: '/', icon: 'home', end: true },
  { label: 'Category', to: '/categories', icon: 'category' },
  { label: 'Cart', to: '/cart', icon: 'cart' },
  { label: 'Orders', to: '/orders', icon: 'orders' },
  { label: 'Profile', to: '/account', icon: 'user' },
];

export const MobileBottomNav: React.FC = () => {
  const { cartCount } = useStore();

  return (
    <nav
      aria-label="Mobile bottom navigation"
      className="fixed right-0 bottom-0 left-0 z-40 border-t border-[#E8E5EF] bg-white/95 backdrop-blur-md pb-[env(safe-area-inset-bottom)] lg:hidden"
    >
      <div className="grid h-16 grid-cols-5 items-center">
        {TABS.map((tab) => (
          <NavLink
            key={tab.to}
            to={tab.to}
            end={tab.end}
            className={({ isActive }) =>
              `relative flex flex-col items-center justify-center gap-0.5 py-1 text-[11px] transition-colors ${
                isActive
                  ? 'font-extrabold text-[#6A0DAD]'
                  : 'font-semibold text-[#6B7280]'
              }`
            }
          >
            {({ isActive }) => (
              <>
                <div className="relative">
                  <HopkidIcon
                    name={tab.icon}
                    active={isActive}
                    className="h-5 w-5"
                  />
                  {tab.icon === 'cart' && cartCount > 0 && (
                    <span className="absolute -top-1.5 -right-2 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#EF4444] px-1 text-[9px] font-extrabold text-white">
                      {cartCount}
                    </span>
                  )}
                </div>
                <span>{tab.label}</span>
              </>
            )}
          </NavLink>
        ))}
      </div>
    </nav>
  );
};
