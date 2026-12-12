import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { HopkidIcon } from '../HopkidIcon';

const TICKER_ITEMS = [
  'NEW ARRIVALS',
  'LITTLE STYLE, BIG PERSONALITY',
  'BOYS COLLECTION',
  'GIRLS COLLECTION',
  'EVERYDAY ESSENTIALS',
  'SPECIAL OCCASIONS',
];

export const HeroSection: React.FC = () => {
  const [loaded, setLoaded] = useState(false);
  useEffect(() => { const t = setTimeout(() => setLoaded(true), 100); return () => clearTimeout(t); }, []);

  return (
  <section className="relative overflow-hidden bg-[#242424] text-white">
    {/* Full-bleed Lifestyle Photography */}
    <div className="relative min-h-[520px] sm:min-h-[600px] lg:min-h-[660px] flex items-center">
      <img
        src="/images/hero-kids.jpg"
        alt="Stylish children wearing Hopkid seasonal collections"
        className={`absolute inset-0 h-full w-full object-cover object-center transition-all duration-[1.2s] ease-out ${loaded ? 'scale-100 opacity-100' : 'scale-110 opacity-0'}`}
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(95deg, rgba(23,19,34,0.82) 0%, rgba(5,122,112,0.52) 52%, rgba(23,19,34,0.22) 100%)',
        }}
      />

      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-4 py-16 sm:px-6 lg:py-24">
        <div className="max-w-2xl">
          <span className={`inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/15 px-4 py-1.5 text-xs font-extrabold uppercase tracking-widest text-[#FABF14] backdrop-blur-md transition-all duration-700 ease-out ${loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`} style={{ transitionDelay: '0.3s' }}>
            <HopkidIcon name="ethnic" className="h-3.5 w-3.5" />
            The Hopkid World · 2026 Edit
          </span>

          <h1 className={`mt-5 text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl transition-all duration-700 ease-out ${loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`} style={{ transitionDelay: '0.5s' }}>
            Little Styles. <br />
            <span className="text-[#FABF14]">Big Adventures.</span>
          </h1>

          <p className={`mt-4 max-w-lg text-base font-medium leading-relaxed text-white/90 sm:text-lg transition-all duration-700 ease-out ${loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`} style={{ transitionDelay: '0.7s' }}>
            Discover thoughtfully curated fashion for every little moment.
          </p>

          <div className={`mt-8 flex flex-wrap items-center gap-3.5 transition-all duration-700 ease-out ${loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`} style={{ transitionDelay: '0.9s' }}>
            <Link
              to="/categories"
              className="inline-flex items-center gap-2 rounded-full bg-[#3BA38B] px-7 py-3.5 text-sm font-extrabold text-white shadow-lg transition-all hover:bg-[#057A70] hover:scale-[1.02]"
            >
              <span>Explore Collection</span>
              <HopkidIcon name="arrowRight" className="h-4 w-4" />
            </Link>
            <Link
              to="/shop?sort=newest"
              className="inline-flex items-center gap-2 rounded-full border border-white/40 bg-white/15 px-7 py-3.5 text-sm font-extrabold text-white backdrop-blur-md transition-all hover:bg-white hover:text-[#242424]"
            >
              <span>Shop New Arrivals</span>
            </Link>
          </div>
        </div>
      </div>
    </div>

    {/* Scrolling Promotional Ticker */}
    <div className="overflow-hidden border-t border-white/15 bg-[#057A70] py-2.5 text-xs font-extrabold uppercase tracking-widest text-white">
      <div className="animate-hopkid-ticker">
        {[...TICKER_ITEMS, ...TICKER_ITEMS, ...TICKER_ITEMS].map((item, idx) => (
          <span key={idx} className="inline-flex items-center gap-4 px-5 whitespace-nowrap">
            <span className="h-1.5 w-1.5 rounded-full bg-[#FABF14]" />
            <span>{item}</span>
          </span>
        ))}
      </div>
    </div>
  </section>
  );
};
