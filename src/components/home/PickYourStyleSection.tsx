import React, { useState } from 'react';
import { DEMO_PRODUCTS } from '../../services/storeService';
import { useStore } from '../../context/StoreContext';
import { HopkidIcon } from '../HopkidIcon';
import { ScrollReveal } from '../common/ScrollReveal';
import type { StoreProduct } from '../../types/store';

const STYLE_COLLECTIONS = [
  { title: 'Little Explorer', bg: 'bg-[#EBF7F4]' },
  { title: 'Mini Gentleman', bg: 'bg-[#FFE4D4]' },
  { title: 'Princess Dreams', bg: 'bg-[#CECAF5]' },
  { title: 'Everyday Comfort', bg: 'bg-[#F1F3CD]' },
  { title: 'Tiny Trendsetter', bg: 'bg-[#EBF7F4]' },
  { title: 'Festive Charm', bg: 'bg-[#FFE4D4]' },
];

export const PickYourStyleSection: React.FC<{ onQuickView: (p: StoreProduct) => void }> = ({
  onQuickView,
}) => {
  const { addToCart, toggleWishlist, wishlist } = useStore();
  const [centerIndex, setCenterIndex] = useState(2);

  const cards = STYLE_COLLECTIONS.map((col, idx) => ({
    ...col,
    product: DEMO_PRODUCTS[idx % DEMO_PRODUCTS.length],
  }));

  return (
    <section className="mx-auto max-w-[1440px] px-4 py-12 sm:px-6 lg:py-16 overflow-hidden">
      <ScrollReveal animation="fade-up" className="text-center max-w-xl mx-auto mb-10">
        <span className="text-xs font-extrabold uppercase tracking-widest text-[#3BA38B]">
          Pick Your Style
        </span>
        <h2 className="mt-1.5 text-2xl font-extrabold tracking-tight text-[#242424] sm:text-4xl">
          Find Their Next Favourite.
        </h2>
      </ScrollReveal>

      {/* Desktop Fanned Cards / Mobile Horizontal Swipe */}
      <div className="flex gap-4 overflow-x-auto pb-4 lg:justify-center lg:overflow-visible snap-x">
        {cards.map((card, idx) => {
          const isCenter = idx === centerIndex;
          const offset = idx - centerIndex;
          const wished = wishlist.includes(card.product.id);

          return (
            <div
              key={card.title}
              onClick={() => setCenterIndex(idx)}
              style={{
                transform:
                  typeof window !== 'undefined' && window.innerWidth >= 1024
                    ? `rotate(${offset * 2.5}deg) translateY(${Math.abs(offset) * 10}px)`
                    : undefined,
              }}
              className={`snap-center shrink-0 w-64 sm:w-56 lg:w-52 rounded-3xl border border-[#EBEBEB] ${card.bg} p-3 transition-all duration-300 cursor-pointer ${
                isCenter
                  ? 'lg:scale-110 shadow-2xl z-20 ring-2 ring-[#3BA38B]'
                  : 'opacity-90 hover:opacity-100 hover:-translate-y-2 z-10'
              }`}
            >
              <div className="relative h-64 overflow-hidden rounded-2xl bg-white">
                <img
                  src={card.product.images[0]}
                  alt={card.title}
                  onClick={(e) => {
                    e.stopPropagation();
                    onQuickView(card.product);
                  }}
                  className="h-full w-full object-cover object-top transition-transform duration-500 hover:scale-105"
                />
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleWishlist(card.product.id);
                  }}
                  aria-label="Wishlist"
                  className="absolute right-2.5 top-2.5 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 shadow-xs"
                >
                  <HopkidIcon name="heart" active={wished} className={`h-4 w-4 ${wished ? 'text-[#A7144C]' : 'text-[#242424]'}`} />
                </button>
              </div>
              <div className="pt-3 px-1">
                <p className="text-sm font-extrabold text-[#242424] truncate">{card.title}</p>
                <div className="mt-1 flex items-center justify-between">
                  <span className="text-xs font-extrabold text-[#057A70]">₹{card.product.price}</span>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      addToCart(card.product, card.product.sizes[0], card.product.colors[0]?.name, 1);
                    }}
                    className="rounded-full bg-[#3BA38B] px-3 py-1 text-[11px] font-extrabold text-white hover:bg-[#057A70]"
                  >
                    Add
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
