import React, { useState } from 'react';
import { RiAppleFill, RiGoogleFill } from '@remixicon/react';

export const SocialAuthButtons: React.FC = () => {
  const [notice, setNotice] = useState<string | null>(null);

  const handleUnavailable = (provider: string) => {
    setNotice(
      `${provider} sign-in is not yet enabled on the backend. Please use your email/mobile and password.`
    );
  };

  return (
    <div className="mt-5">
      <div className="relative flex items-center gap-3">
        <div className="h-px flex-1 bg-[#EBEBEB]" />
        <span className="text-xs font-semibold text-[#6B7280]">Or continue with</span>
        <div className="h-px flex-1 bg-[#EBEBEB]" />
      </div>

      <div className="mt-4 grid grid-cols-2 gap-2.5">
        <button
          type="button"
          onClick={() => handleUnavailable('Google')}
          className="flex h-11 cursor-pointer items-center justify-center gap-2 rounded-xl border border-[#E5E7EB] bg-white px-3 text-xs font-bold text-[#202124] transition-colors hover:border-[#3C9F89]/50 hover:bg-[#F7FAF9] sm:text-sm"
        >
          <RiGoogleFill className="h-4.5 w-4.5 text-[#3C9F89]" aria-hidden="true" />
          <span>Google</span>
        </button>
        <button
          type="button"
          onClick={() => handleUnavailable('Apple')}
          className="flex h-11 cursor-pointer items-center justify-center gap-2 rounded-xl border border-[#E5E7EB] bg-white px-3 text-xs font-bold text-[#202124] transition-colors hover:border-[#3C9F89]/50 hover:bg-[#F7FAF9] sm:text-sm"
        >
          <RiAppleFill className="h-4.5 w-4.5 text-[#202124]" aria-hidden="true" />
          <span>Apple</span>
        </button>
      </div>

      {notice && (
        <p
          role="status"
          className="mt-2.5 rounded-xl border border-[#D1EBE4] bg-[#E8F5F1] px-3 py-2 text-center text-[11px] font-medium text-[#087C68]"
        >
          {notice}
        </p>
      )}
    </div>
  );
};
