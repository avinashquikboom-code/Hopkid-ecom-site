import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { DEMO_PRODUCTS } from '../../services/storeService';
import { useStore } from '../../context/StoreContext';
import { HopkidIcon } from '../HopkidIcon';
import { ScrollReveal } from '../common/ScrollReveal';

const LOOKS = [
  { id: 'casual', title: 'Casual Day Out', subtitle: 'Playful graphic tees & cozy layers', image: '/images/dino-tshirt.jpg', productIndices: [0, 1, 3] },
  { id: 'birthday', title: 'Birthday Party', subtitle: 'Twirl-ready dresses & celebration bows', image: '/images/frill-dress.jpg', productIndices: [2, 1, 0] },
  { id: 'festive', title: 'Festive Celebration', subtitle: 'Heritage weaves with soft linings', image: '/images/offers-clothes.jpg', productIndices: [4, 2, 0] },
  { id: 'summer', title: 'Summer Adventure', subtitle: 'Breezy organic cotton for sunny days', image: '/images/hero-kids.jpg', productIndices: [0, 2, 5] },
  { id: 'gentleman', title: 'Little Gentleman', subtitle: 'Smart casuals for family brunches', image: '/images/purple-hoodie.jpg', productIndices: [1, 0, 4] },
  { id: 'princess', title: 'Princess Collection', subtitle: 'Pastel tulle & embroidered details', image: '/images/frill-dress.jpg', productIndices: [2, 4, 3] },
  { id: 'comfort', title: 'Everyday Comfort', subtitle: 'Soft bio-washed staples for all day', image: '/images/hero-kids.jpg', productIndices: [3, 0, 1] },
  { id: 'family', title: 'Family Celebration', subtitle: 'Coordinated festive looks for siblings', image: '/images/offers-clothes.jpg', productIndices: [4, 2, 1] },
];

export const ShopTheLookSection: React.FC = () => {
  const { addToCart, toggleWishlist, wishlist } = useStore();
  const [activeIdx, setActiveIdx] = useState(0);

  const prevIdx = (activeIdx - 1 + LOOKS.length) % LOOKS.length;
  const nextIdx = (activeIdx + 1) % LOOKS.length;
  const currentLook = LOOKS[activeIdx];

  const lookProducts = currentLook.productIndices
    .map((idx) => DEMO_PRODUCTS[idx % DEMO_PRODUCTS.length])
    .filter(Boolean);

  const totalPrice = lookProducts.reduce((s, p) => s + p.price, 0);
  const totalMrp = lookProducts.reduce((s, p) => s + p.originalPrice, 0);
  const totalSavings = Math.max(0, totalMrp - totalPrice);

  const handleAddCompleteLook = () => {
    for (const p of lookProducts) {
      addToCart(p, p.sizes[0], p.colors[0]?.name, 1);
    }
  };

  return (
    <section className="bg-white py-12 lg:py-16 border-y border-[#EBEBEB]">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6">
        <ScrollReveal animation="fade-up" className="text-center max-w-2xl mx-auto mb-10">
          <span className="text-xs font-extrabold uppercase tracking-widest text-[#3BA38B]">
            Shop The Look
          </span>
          <h2 className="mt-1.5 text-2xl font-extrabold tracking-tight text-[#242424] sm:text-4xl">
            One Look. Every Little Detail.
          </h2>
          <p className="mt-2 text-xs font-semibold text-[#545454] sm:text-sm">
            Swipe through curated outfits and add individual pieces or the complete look in one tap.
          </p>
        </ScrollReveal>

        <ScrollReveal animation="scale-up" delay={0.15} className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-center">
          {/* Carousel */}
          <div className="lg:col-span-7">
            <div className="relative flex items-center justify-center gap-3 sm:gap-5">
              {/* Left Faded Card */}
              <button
                type="button"
                onClick={() => setActiveIdx(prevIdx)}
                className="hidden sm:block w-28 md:w-36 h-72 overflow-hidden rounded-2xl opacity-45 scale-90 transition-all hover:opacity-75"
              >
                <img src={LOOKS[prevIdx].image} alt={LOOKS[prevIdx].title} className="h-full w-full object-cover" />
              </button>

              {/* Center Sharp Card */}
              <div className="relative w-full max-w-sm h-[420px] overflow-hidden rounded-3xl border-2 border-[#3BA38B]/30 shadow-2xl">
                <img
                  src={currentLook.image}
                  alt={currentLook.title}
                  className="h-full w-full object-cover object-top transition-all duration-500"
                />
                <div
                  className="absolute inset-0"
                  style={{ background: 'linear-gradient(180deg, transparent 50%, rgba(23,19,34,0.8) 100%)' }}
                />
                <div className="absolute bottom-0 left-0 right-0 p-5 text-white">
                  <span className="rounded-full bg-[#FABF14] px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider text-[#242424]">
                    Look {activeIdx + 1} of {LOOKS.length}
                  </span>
                  <h3 className="mt-2 text-xl font-extrabold">{currentLook.title}</h3>
                  <p className="text-xs text-white/85">{currentLook.subtitle}</p>
                </div>

                {/* Prev/Next Controls */}
                <button
                  type="button"
                  onClick={() => setActiveIdx(prevIdx)}
                  aria-label="Previous look"
                  className="absolute left-3 top-1/2 -translate-y-1/2 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-[#242424] shadow-md hover:bg-[#3BA38B] hover:text-white"
                >
                  <HopkidIcon name="chevronLeft" className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={() => setActiveIdx(nextIdx)}
                  aria-label="Next look"
                  className="absolute right-3 top-1/2 -translate-y-1/2 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-[#242424] shadow-md hover:bg-[#3BA38B] hover:text-white"
                >
                  <HopkidIcon name="chevronRight" className="h-5 w-5" />
                </button>
              </div>

              {/* Right Faded Card */}
              <button
                type="button"
                onClick={() => setActiveIdx(nextIdx)}
                className="hidden sm:block w-28 md:w-36 h-72 overflow-hidden rounded-2xl opacity-45 scale-90 transition-all hover:opacity-75"
              >
                <img src={LOOKS[nextIdx].image} alt={LOOKS[nextIdx].title} className="h-full w-full object-cover" />
              </button>
            </div>
          </div>

          {/* Complete This Look Panel */}
          <div className="lg:col-span-5 rounded-3xl border border-[#EBEBEB] bg-[#F7F7F7] p-5 sm:p-6">
            <div className="flex items-center justify-between border-b border-[#EBEBEB] pb-3">
              <div>
                <h3 className="text-base font-extrabold text-[#242424]">Complete This Look</h3>
                <p className="text-xs font-semibold text-[#545454]">{currentLook.title}</p>
              </div>
              <span className="rounded-full bg-[#EBF7F4] px-3 py-1 text-xs font-extrabold text-[#057A70]">
                {lookProducts.length} Pieces
              </span>
            </div>

            <div className="mt-4 space-y-3">
              {lookProducts.map((p) => {
                const wished = wishlist.includes(p.id);
                return (
                  <div
                    key={p.id}
                    className="flex items-center gap-3 rounded-2xl border border-[#EBEBEB] bg-white p-3 transition-shadow hover:shadow-sm"
                  >
                    <Link to={`/product/${p.id}`} className="h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-[#F8F8F8]">
                      <img src={p.images[0]} alt={p.name} className="h-full w-full object-cover" />
                    </Link>
                    <div className="min-w-0 flex-1">
                      <Link to={`/product/${p.id}`} className="block truncate text-xs font-extrabold text-[#242424] hover:text-[#3BA38B]">
                        {p.name}
                      </Link>
                      <div className="mt-1 flex items-center gap-2">
                        <span className="text-sm font-extrabold text-[#057A70]">₹{p.price}</span>
                        {p.originalPrice > p.price && (
                          <span className="text-[11px] line-through text-[#545454]">₹{p.originalPrice}</span>
                        )}
                        {p.discountPercent > 0 && (
                          <span className="rounded bg-[#FFE4D4] px-1.5 py-0.5 text-[10px] font-extrabold text-[#A7144C]">
                            {p.discountPercent}% OFF
                          </span>
                        )}
                      </div>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => toggleWishlist(p.id)}
                        aria-label="Toggle wishlist"
                        className="flex h-8 w-8 items-center justify-center rounded-full border border-[#EBEBEB] hover:bg-[#EBF7F4]"
                      >
                        <HopkidIcon name="heart" active={wished} className={`h-4 w-4 ${wished ? 'text-[#A7144C]' : 'text-[#545454]'}`} />
                      </button>
                      <button
                        type="button"
                        onClick={() => addToCart(p, p.sizes[0], p.colors[0]?.name, 1)}
                        className="rounded-full bg-[#3BA38B] px-3 py-1.5 text-[11px] font-extrabold text-white hover:bg-[#057A70]"
                      >
                        Add
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-5 rounded-2xl bg-white p-4 border border-[#EBEBEB]">
              <div className="flex items-center justify-between text-xs font-semibold text-[#545454]">
                <span>Complete Outfit Price</span>
                <span className="text-lg font-extrabold text-[#242424]">₹{totalPrice.toLocaleString('en-IN')}</span>
              </div>
              {totalSavings > 0 && (
                <p className="mt-0.5 text-right text-[11px] font-extrabold text-[#22C55E]">
                  You save ₹{totalSavings.toLocaleString('en-IN')} on this look
                </p>
              )}
              <button
                type="button"
                onClick={handleAddCompleteLook}
                className="mt-3 w-full rounded-full bg-[#3BA38B] py-3 text-xs font-extrabold uppercase tracking-wider text-white shadow-sm hover:bg-[#057A70] transition-colors cursor-pointer"
              >
                Add Complete Look to Cart
              </button>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};
