import React from 'react';
import { RiGlobalLine } from '@remixicon/react';

export const LanguageSelector: React.FC = () => (
  <div className="inline-flex items-center gap-1.5 rounded-full border border-[#E5E7EB] bg-[#F7FAF9] px-3 py-1 text-xs font-semibold text-[#4B5563]">
    <RiGlobalLine className="h-3.5 w-3.5 text-[#3C9F89]" aria-hidden="true" />
    <label htmlFor="auth-lang" className="sr-only">
      Select language
    </label>
    <select
      id="auth-lang"
      defaultValue="en"
      className="cursor-pointer bg-transparent pr-1 text-xs font-semibold text-[#202124] focus:outline-none"
    >
      <option value="en">English</option>
    </select>
  </div>
);
