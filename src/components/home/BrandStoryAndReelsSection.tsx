import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  RiFullscreenLine,
  RiPauseFill,
  RiPlayFill,
  RiVolumeMuteLine,
  RiVolumeUpLine,
} from '@remixicon/react';
import { DEMO_PRODUCTS } from '../../services/storeService';
import { useStore } from '../../context/StoreContext';
import { HopkidIcon } from '../HopkidIcon';
import { ScrollReveal } from '../common/ScrollReveal';

const LIFESTYLE_MOMENTS = [
  { label: 'Kids Playing', image: '/images/dino-tshirt.jpg' },
  { label: 'Birthday Celebrations', image: '/images/frill-dress.jpg' },
  { label: 'Family Outings', image: '/images/hero-kids.jpg' },
  { label: 'Festive Occasions', image: '/images/offers-clothes.jpg' },
];

const REELS = [
  { id: 1, title: 'Dino Playdate Edit', category: 'Boys T-Shirts', campaign: 'Summer 2026', duration: '0:24', image: '/images/dino-tshirt.jpg', productIdx: 0 },
  { id: 2, title: 'Pastel Party Twirl', category: 'Girls Dresses', campaign: 'Birthday Edit', duration: '0:31', image: '/images/frill-dress.jpg', productIdx: 2 },
  { id: 3, title: 'Hopkid Studio Lookbook', category: 'All Collections', campaign: 'Brand Film', duration: '0:42', image: '/images/hero-kids.jpg', productIdx: 1 },
  { id: 4, title: 'Cozy Lavender Fleece', category: 'Hoodies & Sets', campaign: 'Weekend Comfort', duration: '0:19', image: '/images/purple-hoodie.jpg', productIdx: 1 },
  { id: 5, title: 'Festive Celebration', category: 'Ethnic Wear', campaign: 'Festive Edit', duration: '0:28', image: '/images/offers-clothes.jpg', productIdx: 4 },
];

const SEASONAL_COLLECTIONS = [
  { name: 'Birthday Collection', desc: 'Sparkling tulle & celebration silhouettes', image: '/images/frill-dress.jpg', starting: 799, to: '/shop?category=girls' },
  { name: 'Festive Collection', desc: 'Vibrant heritage weaves for family joy', image: '/images/offers-clothes.jpg', starting: 999, to: '/shop?category=ethnic' },
  { name: 'Wedding Collection', desc: 'Regal kurtas & embroidered lehengas', image: '/images/offers-clothes.jpg', starting: 1299, to: '/shop?category=ethnic' },
  { name: 'Summer Collection', desc: 'Breezy 100% organic cotton staples', image: '/images/dino-tshirt.jpg', starting: 419, to: '/shop?category=boys' },
  { name: 'Winter Collection', desc: 'Plush fleece hoodies & cozy layers', image: '/images/purple-hoodie.jpg', starting: 699, to: '/shop?category=boys' },
  { name: 'Everyday Collection', desc: 'Play-proof essentials for school & park', image: '/images/hero-kids.jpg', starting: 399, to: '/shop' },
];

export const BrandStoryAndReelsSection: React.FC = () => {
  const { addToCart } = useStore();
  const [filmPlaying, setFilmPlaying] = useState(false);
  const [filmMuted, setFilmMuted] = useState(true);
  const [activeReelIdx, setActiveReelIdx] = useState(2);
  const [openReel, setOpenReel] = useState<(typeof REELS)[0] | null>(null);
  const [collectionIdx, setCollectionIdx] = useState(2);

  const openReelProduct = openReel ? DEMO_PRODUCTS[openReel.productIdx % DEMO_PRODUCTS.length] : null;

  return (
    <>
      {/* 8. Brand Story – The Little Moments Film */}
      <section className="bg-[#EBF7F4]/60 py-14 lg:py-20 border-y border-[#EBEBEB]">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6">
          <ScrollReveal animation="fade-up" className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-xs font-extrabold uppercase tracking-widest text-[#3BA38B]">
              Hopkid Brand Story
            </span>
            <h2 className="mt-1.5 text-2xl font-extrabold tracking-tight text-[#242424] sm:text-4xl">
              Every Little Moment Matters.
            </h2>
          </ScrollReveal>

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 items-center">
            {/* Left Surrounding Lifestyle */}
            <div className="hidden lg:flex flex-col gap-4 lg:col-span-2">
              {LIFESTYLE_MOMENTS.slice(0, 2).map((m) => (
                <div key={m.label} className="group overflow-hidden rounded-2xl border border-[#EBEBEB] bg-white shadow-sm">
                  <div className="h-36 overflow-hidden">
                    <img src={m.image} alt={m.label} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                  </div>
                  <p className="p-2.5 text-center text-[11px] font-extrabold text-[#242424]">{m.label}</p>
                </div>
              ))}
            </div>

            {/* Center 16:9 Film Frame */}
            <ScrollReveal animation="scale-up" delay={0.1} className="lg:col-span-8">
              <div className="relative aspect-video overflow-hidden rounded-3xl border-4 border-white bg-[#242424] shadow-2xl">
                <img
                  src="/images/hero-kids.jpg"
                  alt="Hopkid Little Moments Brand Film"
                  className={`h-full w-full object-cover transition-transform duration-700 ${filmPlaying ? 'scale-105' : ''}`}
                />
                <div
                  className="absolute inset-0"
                  style={{ background: 'linear-gradient(180deg, rgba(36,36,36,0.12) 0%, rgba(5,122,112,0.55) 100%)' }}
                />

                {/* Center Play/Pause */}
                <button
                  type="button"
                  onClick={() => setFilmPlaying((p) => !p)}
                  aria-label={filmPlaying ? 'Pause brand film' : 'Play brand film'}
                  className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex h-16 w-16 items-center justify-center rounded-full bg-white/90 text-[#057A70] shadow-xl transition-transform hover:scale-110 cursor-pointer"
                >
                  {filmPlaying ? <RiPauseFill className="h-7 w-7" /> : <RiPlayFill className="h-7 w-7 ml-0.5" />}
                </button>

                {/* Bottom Video Controls */}
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-white">
                  <div>
                    <span className="rounded-full bg-[#FABF14] px-2.5 py-0.5 text-[10px] font-extrabold text-[#242424]">
                      {filmPlaying ? 'NOW PLAYING' : 'BRAND FILM'}
                    </span>
                    <p className="mt-1 text-sm font-extrabold">Hopkid · Every Moment is a Celebration</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setFilmMuted((m) => !m)}
                      className="flex h-9 w-9 items-center justify-center rounded-full bg-black/40 backdrop-blur-md hover:bg-black/60"
                      aria-label="Toggle sound"
                    >
                      {filmMuted ? <RiVolumeMuteLine className="h-4 w-4" /> : <RiVolumeUpLine className="h-4 w-4" />}
                    </button>
                    <button
                      type="button"
                      onClick={() => document.documentElement.requestFullscreen?.().catch(() => {})}
                      className="flex h-9 w-9 items-center justify-center rounded-full bg-black/40 backdrop-blur-md hover:bg-black/60"
                      aria-label="Fullscreen"
                    >
                      <RiFullscreenLine className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>

              <div className="mt-7 text-center">
                <Link
                  to="/categories"
                  className="inline-flex items-center gap-2 rounded-full bg-[#3BA38B] px-7 py-3 text-xs font-extrabold uppercase tracking-wider text-white shadow-md hover:bg-[#057A70]"
                >
                  Discover the Collection <HopkidIcon name="arrowRight" className="h-4 w-4" />
                </Link>
              </div>
            </ScrollReveal>

            {/* Right Surrounding Lifestyle */}
            <div className="hidden lg:flex flex-col gap-4 lg:col-span-2">
              {LIFESTYLE_MOMENTS.slice(2, 4).map((m) => (
                <div key={m.label} className="group overflow-hidden rounded-2xl border border-[#EBEBEB] bg-white shadow-sm">
                  <div className="h-36 overflow-hidden">
                    <img src={m.image} alt={m.label} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                  </div>
                  <p className="p-2.5 text-center text-[11px] font-extrabold text-[#242424]">{m.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 9. Hopkid Style Reels */}
      <section className="mx-auto max-w-[1440px] px-4 py-12 sm:px-6 lg:py-16 overflow-hidden">
        <ScrollReveal animation="fade-up" className="flex flex-wrap items-end justify-between gap-4 mb-8">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-widest text-[#3BA38B]">
              Hopkid Style Reels
            </span>
            <h2 className="mt-1.5 text-2xl font-extrabold tracking-tight text-[#242424] sm:text-4xl">
              Little Styles in Motion.
            </h2>
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setActiveReelIdx((i) => (i - 1 + REELS.length) % REELS.length)}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[#EBEBEB] bg-white hover:bg-[#EBF7F4]"
              aria-label="Previous reel"
            >
              <HopkidIcon name="chevronLeft" className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => setActiveReelIdx((i) => (i + 1) % REELS.length)}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[#EBEBEB] bg-white hover:bg-[#EBF7F4]"
              aria-label="Next reel"
            >
              <HopkidIcon name="chevronRight" className="h-5 w-5" />
            </button>
          </div>
        </ScrollReveal>

        <ScrollReveal animation="fade-up" delay={0.1}>
        <div className="flex gap-4 overflow-x-auto pb-4 lg:justify-center lg:overflow-visible snap-x">
          {REELS.map((reel, idx) => {
            const isCenter = idx === activeReelIdx;
            const offset = idx - activeReelIdx;
            return (
              <div
                key={reel.id}
                onClick={() => setActiveReelIdx(idx)}
                style={{
                  transform:
                    typeof window !== 'undefined' && window.innerWidth >= 1024
                      ? `rotate(${offset * 2}deg) translateY(${Math.abs(offset) * 8}px)`
                      : undefined,
                }}
                className={`snap-center relative shrink-0 w-56 h-96 overflow-hidden rounded-3xl border border-[#EBEBEB] bg-[#242424] text-white transition-all duration-300 cursor-pointer ${
                  isCenter ? 'lg:scale-105 shadow-2xl z-20 ring-2 ring-[#3BA38B]' : 'opacity-85 hover:opacity-100 z-10'
                }`}
              >
                <img src={reel.image} alt={reel.title} className="h-full w-full object-cover object-top" />
                <div
                  className="absolute inset-0"
                  style={{ background: 'linear-gradient(180deg, rgba(0,0,0,0.2) 0%, rgba(0,0,0,0.8) 100%)' }}
                />
                <div className="absolute top-3 left-3 right-3 flex items-center justify-between text-[10px] font-extrabold">
                  <span className="rounded-full bg-black/50 px-2.5 py-1 backdrop-blur-xs">Reel #{reel.id}</span>
                  <span className="rounded-full bg-black/50 px-2.5 py-1 backdrop-blur-xs">{reel.duration}</span>
                </div>

                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setOpenReel(reel);
                  }}
                  aria-label="Play reel"
                  className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex h-12 w-12 items-center justify-center rounded-full bg-white/90 text-[#057A70] shadow-lg hover:scale-110"
                >
                  <RiPlayFill className="h-6 w-6 ml-0.5" />
                </button>

                <div className="absolute bottom-3 left-3 right-3">
                  <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#FABF14]">
                    {reel.campaign} · {reel.category}
                  </span>
                  <p className="mt-0.5 text-sm font-extrabold">{reel.title}</p>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setOpenReel(reel);
                    }}
                    className="mt-2 w-full rounded-full bg-[#3BA38B] py-1.5 text-[11px] font-extrabold text-white hover:bg-[#057A70]"
                  >
                    Shop This Look
                  </button>
                </div>
              </div>
            );
          })}
        </div>
        </ScrollReveal>
      </section>

      {/* 10. Featured Collections – Seasonal Edits */}
      <section className="bg-white py-12 lg:py-16 border-y border-[#EBEBEB]">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6">
          <ScrollReveal animation="fade-up" className="text-center max-w-xl mx-auto mb-10">
            <span className="text-xs font-extrabold uppercase tracking-widest text-[#3BA38B]">
              Featured Collections
            </span>
            <h2 className="mt-1.5 text-2xl font-extrabold tracking-tight text-[#242424] sm:text-4xl">
              Made for Their Special Moments.
            </h2>
          </ScrollReveal>

          <ScrollReveal animation="fade-up" staggerChildren={0.08} className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-6">
            {SEASONAL_COLLECTIONS.map((col, idx) => {
              const isCenter = idx === collectionIdx;
              return (
                <div
                  key={col.name}
                  onMouseEnter={() => setCollectionIdx(idx)}
                  className={`group relative h-80 overflow-hidden rounded-3xl border border-[#EBEBEB] transition-all duration-300 ${
                    isCenter ? 'lg:scale-[1.03] shadow-xl ring-2 ring-[#3BA38B]' : 'shadow-xs'
                  }`}
                >
                  <img
                    src={col.image}
                    alt={col.name}
                    className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                  <div
                    className="absolute inset-0"
                    style={{ background: 'linear-gradient(180deg, transparent 35%, rgba(23,19,34,0.85) 100%)' }}
                  />
                  <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
                    <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#FABF14]">
                      From ₹{col.starting}
                    </span>
                    <h3 className="mt-0.5 text-base font-extrabold">{col.name}</h3>
                    <p className="mt-0.5 text-[11px] text-white/80 line-clamp-2">{col.desc}</p>
                    <Link
                      to={col.to}
                      className="mt-2.5 inline-flex items-center gap-1 rounded-full bg-white/95 px-3 py-1 text-[10px] font-extrabold text-[#057A70] hover:bg-[#FABF14] hover:text-[#242424]"
                    >
                      Explore <HopkidIcon name="arrowRight" className="h-3 w-3" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </ScrollReveal>
        </div>
      </section>

      {/* Fullscreen Reel Viewer Modal */}
      {openReel && openReelProduct && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
          onClick={() => setOpenReel(null)}
        >
          <div
            className="relative grid w-full max-w-3xl overflow-hidden rounded-3xl bg-white shadow-2xl sm:grid-cols-2"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-96 sm:h-[520px] bg-[#242424]">
              <img src={openReel.image} alt={openReel.title} className="h-full w-full object-cover" />
              <div className="absolute bottom-4 left-4 right-4 text-white">
                <span className="rounded-full bg-[#FABF14] px-2.5 py-0.5 text-[10px] font-extrabold text-[#242424]">
                  {openReel.campaign}
                </span>
                <h3 className="mt-1 text-lg font-extrabold">{openReel.title}</h3>
              </div>
            </div>
            <div className="flex flex-col justify-between p-6">
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-extrabold uppercase tracking-wider text-[#3BA38B]">
                    Featured in This Reel
                  </span>
                  <button type="button" onClick={() => setOpenReel(null)} className="rounded-full p-1 hover:bg-[#F8F8F8]">
                    <HopkidIcon name="close" className="h-5 w-5" />
                  </button>
                </div>
                <div className="mt-4 flex gap-3 rounded-2xl border border-[#EBEBEB] p-3">
                  <img src={openReelProduct.images[0]} alt={openReelProduct.name} className="h-20 w-20 rounded-xl object-cover" />
                  <div>
                    <p className="text-sm font-extrabold text-[#242424]">{openReelProduct.name}</p>
                    <p className="text-xs text-[#545454]">{openReelProduct.brand}</p>
                    <p className="mt-1 text-base font-extrabold text-[#057A70]">₹{openReelProduct.price}</p>
                  </div>
                </div>
              </div>
              <div className="mt-6 space-y-2">
                <button
                  type="button"
                  onClick={() => {
                    addToCart(openReelProduct, openReelProduct.sizes[0], openReelProduct.colors[0]?.name, 1);
                    setOpenReel(null);
                  }}
                  className="w-full rounded-full bg-[#3BA38B] py-3 text-xs font-extrabold uppercase tracking-wider text-white hover:bg-[#057A70]"
                >
                  Add Featured Outfit to Cart
                </button>
                <Link
                  to={`/product/${openReelProduct.id}`}
                  onClick={() => setOpenReel(null)}
                  className="block w-full rounded-full border border-[#EBEBEB] py-2.5 text-center text-xs font-extrabold text-[#242424] hover:bg-[#EBF7F4]"
                >
                  View Product Details
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
