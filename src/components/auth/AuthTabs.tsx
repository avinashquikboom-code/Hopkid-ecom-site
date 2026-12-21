import React from 'react';

export type AuthTabMode = 'login' | 'signup';

interface AuthTabsProps {
  active: AuthTabMode;
  onChange: (mode: AuthTabMode) => void;
}

export const AuthTabs: React.FC<AuthTabsProps> = ({ active, onChange }) => (
  <div
    role="tablist"
    aria-label="Authentication mode"
    className="relative grid grid-cols-2 rounded-2xl bg-[#E8F5F1] p-1"
  >
    {(['login', 'signup'] as const).map((mode) => {
      const isActive = active === mode;
      return (
        <button
          key={mode}
          type="button"
          role="tab"
          aria-selected={isActive}
          onClick={() => onChange(mode)}
          className={`cursor-pointer rounded-xl py-2.5 text-sm font-bold transition-all duration-200 focus-visible:ring-3 focus-visible:ring-[#3C9F89]/35 focus-visible:outline-none ${
            isActive
              ? 'bg-[#3C9F89] text-white shadow-sm'
              : 'text-[#202124] hover:bg-white/60'
          }`}
        >
          {mode === 'login' ? 'Login' : 'Sign Up'}
        </button>
      );
    })}
  </div>
);
