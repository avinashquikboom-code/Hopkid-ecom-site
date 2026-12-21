import React, { useEffect, useState } from 'react';
import {
  RiShieldCheckLine,
  RiShoppingBag3Line,
  RiTruckLine,
} from '@remixicon/react';

const FEATURES = [
  {
    icon: RiShoppingBag3Line,
    title: 'Shop Latest Collections',
    desc: 'Explore a wide range of curated kids fashion, toys and daily essentials.',
  },
  {
    icon: RiTruckLine,
    title: 'Track Your Orders',
    desc: 'Get real-time updates, from store packing right to your doorstep.',
  },
  {
    icon: RiShieldCheckLine,
    title: 'Secure & Easy Shopping',
    desc: 'Multiple payment options with encrypted checkout and complete safety.',
  },
];

const SLIDES = [
  {
    image: '/images/hero-kids.jpg',
    caption: 'New Season Arrivals',
    sub: 'Soft cottons & playful styles',
  },
  {
    image: '/images/offers-clothes.jpg',
    caption: 'Curated Combo Sets',
    sub: 'Ready for every adventure',
  },
  {
    image: '/images/purple-hoodie.jpg',
    caption: 'Everyday Comfort',
    sub: 'Loved by kids & parents',
  },
];

export const AuthBrandPanel: React.FC = () => {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % SLIDES.length);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  const current = SLIDES[activeSlide];

  return (
    <section
      aria-label="Hopkid shopping highlights"
      className="relative flex flex-col justify-between overflow-hidden px-7 py-10 text-white lg:px-12 lg:py-12 xl:px-16"
      style={{
        background: 'linear-gradient(155deg, #3C9F89 0%, #168F7D 48%, #087C68 100%)',
      }}
    >
      {/* Subtle decorative glow blobs */}
      <div className="pointer-events-none absolute -top-24 -left-24 h-72 w-72 rounded-full bg-white/10 blur-3xl" />
      <div className="pointer-events-none absolute right-0 -bottom-24 h-80 w-80 rounded-full bg-emerald-300/15 blur-3xl" />

      {/* Curved transition divider on desktop */}
      <svg
        aria-hidden="true"
        viewBox="0 0 80 800"
        preserveAspectRatio="none"
        className="pointer-events-none absolute top-0 -right-1 hidden h-full w-14 text-[#F7FAF9] lg:block"
      >
        <path
          d="M80,0 L80,800 L18,800 C56,640 0,480 34,320 C62,180 18,80 42,0 Z"
          fill="currentColor"
        />
      </svg>

      {/* Top Logo */}
      <div className="relative z-10 animate-auth-fade-in">
        <div className="inline-flex flex-col items-start rounded-2xl bg-white/95 px-4 py-2.5 shadow-sm">
          <img src="/hopkid-wordmark.png" alt="Hopkid" className="h-auto w-32" />
          <span className="mt-0.5 self-end text-[10px] font-bold tracking-wide text-[#087C68]">
            by Little Laugh
          </span>
        </div>
      </div>

      {/* Main Heading & Feature Cards */}
      <div className="relative z-10 my-8 max-w-md space-y-6">
        <div className="animate-auth-fade-up">
          <h2 className="font-brand text-3xl font-bold tracking-tight sm:text-4xl">
            Shop • Order • Track
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-emerald-50/95">
            Your one-stop retail experience for kids fashion, lifestyle and more.
          </p>
        </div>

        <div className="space-y-3">
          {FEATURES.map((feat, idx) => {
            const Icon = feat.icon;
            return (
              <div
                key={feat.title}
                style={{ animationDelay: `${120 + idx * 90}ms` }}
                className="animate-auth-fade-up flex items-start gap-3.5 rounded-2xl border border-white/15 bg-white/12 p-3.5 backdrop-blur-sm transition-colors hover:bg-white/18"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/20 text-white">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-white">{feat.title}</h3>
                  <p className="mt-0.5 text-xs leading-snug text-emerald-50/85">
                    {feat.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Bottom Floating Showcase + Carousel Indicators */}
      <div className="relative z-10 max-w-md">
        <div className="animate-hopkid-float relative overflow-hidden rounded-3xl border border-white/25 bg-white/10 p-2 shadow-xl backdrop-blur-sm">
          <div className="relative aspect-[16/9] overflow-hidden rounded-2xl bg-white">
            <img
              src={current.image}
              alt={current.caption}
              className="h-full w-full object-cover object-top transition-opacity duration-500"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/65 via-black/25 to-transparent px-4 py-3 text-white">
              <p className="text-xs font-extrabold">{current.caption}</p>
              <p className="text-[11px] text-white/85">{current.sub}</p>
            </div>
          </div>
        </div>

        <div className="mt-4 flex items-center justify-center gap-2" role="tablist" aria-label="Showcase slides">
          {SLIDES.map((slide, idx) => (
            <button
              key={slide.caption}
              type="button"
              role="tab"
              aria-selected={idx === activeSlide}
              aria-label={`View slide ${idx + 1}: ${slide.caption}`}
              onClick={() => setActiveSlide(idx)}
              className={`h-2 cursor-pointer rounded-full transition-all duration-300 ${
                idx === activeSlide ? 'w-7 bg-white' : 'w-2 bg-white/45 hover:bg-white/70'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
