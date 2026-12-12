import React from 'react';
import { Link } from 'react-router-dom';
import { DEMO_PRODUCTS } from '../../services/storeService';
import { useStore } from '../../context/StoreContext';
import type { StoreProduct } from '../../types/store';
import { HopkidIcon } from '../HopkidIcon';
import { ScrollReveal } from '../common/ScrollReveal';

export const ArrivalsBestsellersReviewsSection: React.FC<{
  onQuickView: (p: StoreProduct) => void;
}> = ({ onQuickView }) => {
  const { addToCart, toggleWishlist, wishlist } = useStore();

  const newArrivals = DEMO_PRODUCTS.filter((p) => p.isNewArrival);
  const bestsellers = DEMO_PRODUCTS.filter((p) => p.isBestSeller);

  return (
    <>
      {/* 11. New Arrivals */}
      <section className="mx-auto max-w-[1440px] px-4 py-12 sm:px-6 lg:py-16">
        <ScrollReveal animation="fade-up" className="flex flex-wrap items-end justify-between gap-4 mb-8">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-widest text-[#3BA38B]">
              Just Dropped
            </span>
            <h2 className="mt-1.5 text-2xl font-extrabold tracking-tight text-[#242424] sm:text-4xl">
              New Arrivals – Latest Little Trends
            </h2>
          </div>
          <Link
            to="/shop?sort=newest"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#3BA38B] px-5 py-2 text-xs font-extrabold text-[#057A70] hover:bg-[#EBF7F4]"
          >
            View All New Arrivals <HopkidIcon name="arrowRight" className="h-3.5 w-3.5" />
          </Link>
        </ScrollReveal>

        <ScrollReveal animation="fade-up" staggerChildren={0.1} className="grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-3 lg:grid-cols-4">
          {newArrivals.map((p) => {
            const wished = wishlist.includes(p.id);
            return (
              <div key={p.id} className="group rounded-3xl border border-[#EBEBEB] bg-white overflow-hidden transition-all hover:-translate-y-1 hover:shadow-xl">
                <div className="relative aspect-[4/5] bg-[#F8F8F8] overflow-hidden">
                  <img
                    src={p.images[0]}
                    alt={p.name}
                    onClick={() => onQuickView(p)}
                    className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105 cursor-pointer"
                  />
                  <span className="absolute left-3 top-3 rounded-full bg-[#3BA38B] px-2.5 py-0.5 text-[10px] font-extrabold uppercase text-white">
                    New
                  </span>
                  <button
                    type="button"
                    onClick={() => toggleWishlist(p.id)}
                    className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 shadow-xs"
                  >
                    <HopkidIcon name="heart" active={wished} className={`h-4 w-4 ${wished ? 'text-[#A7144C]' : ''}`} />
                  </button>
                </div>
                <div className="p-4">
                  <Link to={`/product/${p.id}`} className="block truncate text-sm font-extrabold text-[#242424] hover:text-[#3BA38B]">
                    {p.name}
                  </Link>
                  <div className="mt-2 flex items-center justify-between">
                    <span className="text-base font-extrabold text-[#057A70]">₹{p.price}</span>
                    <button
                      type="button"
                      onClick={() => addToCart(p, p.sizes[0], p.colors[0]?.name, 1)}
                      className="rounded-full bg-[#EBF7F4] px-3 py-1.5 text-[11px] font-extrabold text-[#057A70] hover:bg-[#3BA38B] hover:text-white"
                    >
                      Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </ScrollReveal>
      </section>

      {/* 12. Bestsellers */}
      <section className="bg-[#FFE4D4]/45 py-12 lg:py-16 border-y border-[#EBEBEB]">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6">
          <ScrollReveal animation="fade-up" className="flex flex-wrap items-end justify-between gap-4 mb-8">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-widest text-[#A7144C]">
                Customer Favourites
              </span>
              <h2 className="mt-1.5 text-2xl font-extrabold tracking-tight text-[#242424] sm:text-4xl">
                Little Favourites, Loved by Everyone.
              </h2>
            </div>
            <Link
              to="/shop?sort=bestsellers"
              className="inline-flex items-center gap-1.5 rounded-full bg-[#3BA38B] px-5 py-2 text-xs font-extrabold text-white hover:bg-[#057A70]"
            >
              View All Bestsellers <HopkidIcon name="arrowRight" className="h-3.5 w-3.5" />
            </Link>
          </ScrollReveal>

          <ScrollReveal animation="fade-up" staggerChildren={0.1} className="grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-3 lg:grid-cols-4">
            {bestsellers.map((p) => {
              const wished = wishlist.includes(p.id);
              return (
                <div key={p.id} className="group rounded-3xl border border-[#EBEBEB] bg-white overflow-hidden transition-all hover:-translate-y-1 hover:shadow-xl">
                  <div className="relative aspect-[4/5] bg-[#F8F8F8] overflow-hidden">
                    <img
                      src={p.images[0]}
                      alt={p.name}
                      onClick={() => onQuickView(p)}
                      className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105 cursor-pointer"
                    />
                    <span className="absolute left-3 top-3 rounded-full bg-[#FABF14] px-2.5 py-0.5 text-[10px] font-extrabold uppercase text-[#242424]">
                      Bestseller
                    </span>
                    <button
                      type="button"
                      onClick={() => toggleWishlist(p.id)}
                      className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 shadow-xs"
                    >
                      <HopkidIcon name="heart" active={wished} className={`h-4 w-4 ${wished ? 'text-[#A7144C]' : ''}`} />
                    </button>
                  </div>
                  <div className="p-4">
                    <Link to={`/product/${p.id}`} className="block truncate text-sm font-extrabold text-[#242424] hover:text-[#3BA38B]">
                      {p.name}
                    </Link>
                    <div className="mt-1 flex items-center gap-1 text-xs font-bold text-[#545454]">
                      <HopkidIcon name="star" className="h-3.5 w-3.5 text-[#FABF14]" />
                      <span>{p.rating}</span>
                      <span>({p.reviewCount})</span>
                    </div>
                    <div className="mt-2 flex items-center justify-between">
                      <span className="text-base font-extrabold text-[#057A70]">₹{p.price}</span>
                      <button
                        type="button"
                        onClick={() => addToCart(p, p.sizes[0], p.colors[0]?.name, 1)}
                        className="rounded-full bg-[#3BA38B] px-3 py-1.5 text-[11px] font-extrabold text-white hover:bg-[#057A70]"
                      >
                        Quick Add
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </ScrollReveal>
        </div>
      </section>

      {/* 13. Customer Reviews and Trust */}
      <section className="mx-auto max-w-[1440px] px-4 py-12 sm:px-6 lg:py-16">
        <ScrollReveal animation="fade-up" className="text-center max-w-xl mx-auto mb-8">
          <span className="text-xs font-extrabold uppercase tracking-widest text-[#3BA38B]">
            Parents Love Hopkid
          </span>
          <h2 className="mt-1.5 text-2xl font-extrabold tracking-tight text-[#242424] sm:text-3xl">
            Verified Product Ratings
          </h2>
          <p className="mt-1.5 text-xs font-semibold text-[#545454]">
            Live product ratings from Hopkid store catalog
          </p>
        </ScrollReveal>

        <ScrollReveal animation="fade-up" staggerChildren={0.12} className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {DEMO_PRODUCTS.slice(0, 3).map((p) => (
            <div key={p.id} className="rounded-3xl border border-[#EBEBEB] bg-white p-5 shadow-xs">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1 text-[#FABF14]">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <HopkidIcon key={i} name="star" className="h-4 w-4" />
                  ))}
                </div>
                <span className="rounded-full bg-[#EBF7F4] px-2.5 py-0.5 text-[10px] font-extrabold text-[#057A70]">
                  {p.rating} / 5 ({p.reviewCount} ratings)
                </span>
              </div>
              <p className="mt-3 text-xs font-bold text-[#242424]">{p.name}</p>
              <p className="mt-1 text-xs text-[#545454]">{p.material}</p>
              <Link to={`/product/${p.id}`} className="mt-3 inline-block text-xs font-extrabold text-[#3BA38B] hover:underline">
                View Product & Details
              </Link>
            </div>
          ))}
        </ScrollReveal>
      </section>
    </>
  );
};
