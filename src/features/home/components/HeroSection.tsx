import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { HopkidIcon } from '@/components/ui/HopkidIcon';
import { fetchStorefrontBanners, type StoreBanner } from '@/features/catalog/api';

const TICKER_ITEMS = [
  'NEW ARRIVALS',
  'LITTLE STYLE, BIG PERSONALITY',
  'BOYS COLLECTION',
  'GIRLS COLLECTION',
  'EVERYDAY ESSENTIALS',
  'SPECIAL OCCASIONS',
];

const FALLBACK_SLIDE: StoreBanner = {
  id: 'default-hero',
  title: 'Little Styles. Big Adventures.',
  subtitle: 'The Hopkid World · 2026 Edit',
  description: 'Discover thoughtfully curated fashion for every little moment.',
  imageUrl: '/images/hero-kids.jpg',
  desktopImageUrl: '/images/hero-kids.jpg',
  tabletImageUrl: '/images/hero-kids.jpg',
  mobileImageUrl: '/images/hero-kids.jpg',
  ctaText: 'Explore Collection',
  linkUrl: '/categories',
  showPrimaryCta: true,
  showSecondaryCta: true,
  secondaryCtaText: 'Shop New Arrivals',
  secondaryLinkUrl: '/shop?sort=newest',
  placement: 'HOME_HERO',
  priority: 0,
};

export const HeroSection: React.FC = () => {
  const [loaded, setLoaded] = useState(false);
  const [banners, setBanners] = useState<StoreBanner[]>([]);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 80);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    let active = true;
    fetchStorefrontBanners('WEB', 'HOME_HERO')
      .then((list) => {
        if (active && list.length > 0) {
          setBanners(list);
          setActiveIndex(0);
        }
      })
      .catch(() => {
        // Keep fallback hero silently if backend is unreachable
      });
    return () => {
      active = false;
    };
  }, []);

  const slides = banners.length > 0 ? banners : [FALLBACK_SLIDE];
  const current = slides[activeIndex % slides.length];

  useEffect(() => {
    if (slides.length <= 1) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => window.clearInterval(timer);
  }, [slides.length]);

  const showPrimary =
    Boolean(current.showPrimaryCta) &&
    Boolean(current.ctaText?.trim()) &&
    Boolean(current.linkUrl?.trim());
  const showSecondary =
    Boolean(current.showSecondaryCta) &&
    Boolean(current.secondaryCtaText?.trim()) &&
    Boolean(current.secondaryLinkUrl?.trim());
  const isPrimaryExternal = Boolean(current.linkUrl && /^https?:\/\//i.test(current.linkUrl));
  const isSecondaryExternal = Boolean(
    current.secondaryLinkUrl && /^https?:\/\//i.test(current.secondaryLinkUrl)
  );
  const desktopSrc = current.desktopImageUrl || current.imageUrl || '/images/hero-kids.jpg';
  const tabletSrc = current.tabletImageUrl || desktopSrc;
  const mobileSrc = current.mobileImageUrl || tabletSrc;

  return (
    <section className="relative overflow-hidden bg-white text-white">
      {/* Responsive Banner Photography — rendered directly with original colors & brightness */}
      <div className="relative flex min-h-[520px] items-center sm:min-h-[600px] lg:min-h-[660px]">
        <picture className="absolute inset-0 h-full w-full">
          <source media="(max-width: 639px)" srcSet={mobileSrc} />
          <source media="(max-width: 1023px)" srcSet={tabletSrc} />
          <img
            key={current.id}
            src={desktopSrc}
            alt={current.title}
            onError={(e) => {
              (e.currentTarget as HTMLImageElement).src = '/images/hero-kids.jpg';
            }}
            className={`h-full w-full object-cover object-center transition-transform duration-[1.0s] ease-out ${
              loaded ? 'scale-100' : 'scale-105'
            }`}
          />
        </picture>
        {banners.length === 0 && (
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(95deg, rgba(23,19,34,0.68) 0%, rgba(23,19,34,0.22) 50%, rgba(23,19,34,0) 100%)',
            }}
          />
        )}

        <div className="relative z-10 mx-auto w-full max-w-[1440px] px-4 py-16 sm:px-6 lg:py-24">
          <div className="max-w-2xl">
            {current.subtitle && (
              <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/15 px-4 py-1.5 text-xs font-extrabold uppercase tracking-widest text-sunshine backdrop-blur-md">
                <HopkidIcon name="ethnic" className="h-3.5 w-3.5" />
                {current.subtitle}
              </span>
            )}

            <h1 className="mt-5 text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
              {current.title}
            </h1>

            {current.description && (
              <p className="mt-4 max-w-lg text-base font-medium leading-relaxed text-white/90 sm:text-lg">
                {current.description}
              </p>
            )}

            {(showPrimary || showSecondary) && (
              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                {showPrimary &&
                  (isPrimaryExternal ? (
                    <a
                      href={current.linkUrl!}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-brand px-7 py-3.5 text-sm font-extrabold text-white shadow-lg transition-all hover:scale-[1.02] hover:bg-brand-dark"
                    >
                      <span>{current.ctaText}</span>
                      <HopkidIcon name="arrowRight" className="h-4 w-4" />
                    </a>
                  ) : (
                    <Link
                      to={current.linkUrl!}
                      className="inline-flex items-center gap-2 rounded-full bg-brand px-7 py-3.5 text-sm font-extrabold text-white shadow-lg transition-all hover:scale-[1.02] hover:bg-brand-dark"
                    >
                      <span>{current.ctaText}</span>
                      <HopkidIcon name="arrowRight" className="h-4 w-4" />
                    </Link>
                  ))}
                {showSecondary &&
                  (isSecondaryExternal ? (
                    <a
                      href={current.secondaryLinkUrl!}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-white/40 bg-white/15 px-7 py-3.5 text-sm font-extrabold text-white backdrop-blur-md transition-all hover:bg-white hover:text-ink"
                    >
                      <span>{current.secondaryCtaText}</span>
                    </a>
                  ) : (
                    <Link
                      to={current.secondaryLinkUrl!}
                      className="inline-flex items-center gap-2 rounded-full border border-white/40 bg-white/15 px-7 py-3.5 text-sm font-extrabold text-white backdrop-blur-md transition-all hover:bg-white hover:text-ink"
                    >
                      <span>{current.secondaryCtaText}</span>
                    </Link>
                  ))}
              </div>
            )}
          </div>
        </div>

        {/* Indicator Dots when multiple banners are published */}
        {slides.length > 1 && (
          <div className="absolute bottom-6 left-1/2 z-20 flex -translate-x-1/2 items-center gap-2">
            {slides.map((s, idx) => (
              <button
                key={s.id}
                type="button"
                aria-label={`Show banner ${idx + 1}`}
                onClick={() => setActiveIndex(idx)}
                className={`h-2.5 rounded-full transition-all ${
                  idx === activeIndex ? 'w-8 bg-sunshine' : 'w-2.5 bg-white/60 hover:bg-white'
                }`}
              />
            ))}
          </div>
        )}
      </div>

      {/* Scrolling Promotional Ticker */}
      <div className="overflow-hidden border-t border-white/15 bg-brand py-2.5 text-xs font-extrabold uppercase tracking-widest text-white">
        <div className="animate-hopkid-ticker">
          {[...TICKER_ITEMS, ...TICKER_ITEMS, ...TICKER_ITEMS].map((item, idx) => (
            <span key={idx} className="inline-flex items-center gap-4 px-5 whitespace-nowrap">
              <span className="h-1.5 w-1.5 rounded-full bg-sunshine" />
              <span>{item}</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};
