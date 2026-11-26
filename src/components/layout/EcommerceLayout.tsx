import React from 'react';
import { Outlet } from 'react-router-dom';
import { EcommerceHeader } from './EcommerceHeader';
import { Footer, NewsletterSection } from './NewsletterAndFooter';

export const EcommerceLayout: React.FC = () => (
  <div className="flex min-h-screen flex-col bg-[#FCFAFF] text-[#171322]">
    <EcommerceHeader />
    <main className="flex-1">
      <Outlet />
    </main>
    <div className="mt-14">
      <NewsletterSection />
      <Footer />
    </div>
  </div>
);
