import React from 'react';
import { Outlet } from 'react-router-dom';
import { EcommerceHeader } from './EcommerceHeader';
import { MobileBottomNav } from './MobileBottomNav';
import { Footer, NewsletterSection } from './NewsletterAndFooter';

export const EcommerceLayout: React.FC = () => (
  <div className="flex min-h-screen flex-col bg-surface pb-16 text-ink lg:pb-0">
    <EcommerceHeader />
    <main className="flex-1">
      <Outlet />
    </main>
    <div className="mt-10">
      <NewsletterSection />
      <Footer />
    </div>
    <MobileBottomNav />
  </div>
);
