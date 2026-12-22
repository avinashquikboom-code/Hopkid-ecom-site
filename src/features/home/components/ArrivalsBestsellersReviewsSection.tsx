import React from 'react';
import { Link } from 'react-router-dom';
import { useStore } from '@/store/StoreContext';
import type { StoreProduct } from '@/features/catalog/types';
import { HopkidIcon } from '@/components/ui/HopkidIcon';
import { RatingWidget } from '@/components/ui/UIPrimitives';
import { ScrollReveal } from '@/components/ui/ScrollReveal';

export const ArrivalsBestsellersReviewsSection: React.FC<{
  newArrivals: StoreProduct[];
  bestsellers: StoreProduct[];
  onQuickView: (p: StoreProduct) => void;
}> = ({ newArrivals, bestsellers, onQuickView }) => {
  const { addToCart, toggleWishlist, wishlist } = useStore();

  const rated = [...bestsellers, ...newArrivals]
    .filter((p, i, all) => p.reviewCount > 0 && all.findIndex((q) => q.id === p.id) === i)
    .slice(0, 3);

  return (
    <>
      {/* 11. New Arrivals */}
      {newArrivals.length > 0 && <section className="mx-auto max-w-[1440px] px-4 py-12 sm:px-6 lg:py-16">
        <ScrollReveal animation="fade-up" className="flex flex-wrap items-end justify-between gap-4 mb-8">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-widest text-brand">
              Just Dropped
            </span>
            <h2 className="mt-1.5 text-2xl font-extrabold tracking-tight text-ink sm:text-4xl">
              New Arrivals – Latest Little Trends
            </h2>
          </div>
          <Link
            to="/shop?sort=newest"
            className="inline-flex items-center gap-1.5 rounded-full border border-brand px-5 py-2 text-xs font-extrabold text-brand-dark hover:bg-mint"
          >
            View All New Arrivals <HopkidIcon name="arrowRight" className="h-3.5 w-3.5" />
          </Link>
        </ScrollReveal>

        <ScrollReveal animation="fade-up" staggerChildren={0.1} className="grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-3 lg:grid-cols-4">
          {newArrivals.map((p) => {
            const wished = wishlist.includes(p.id);
            return (
              <div key={p.id} className="group rounded-3xl border border-line bg-white overflow-hidden transition-all hover:-translate-y-1 hover:shadow-xl">
                <div className="relative aspect-[4/5] bg-surface overflow-hidden">
                  <img
                    src={p.images[0]}
                    alt={p.name}
                    onClick={() => onQuickView(p)}
                    className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105 cursor-pointer"
                  />
                  <span className="absolute left-3 top-3 rounded-full bg-brand px-2.5 py-0.5 text-[10px] font-extrabold uppercase text-white">
                    New
                  </span>
                  <button
                    type="button"
                    onClick={() => toggleWishlist(p.id)}
                    className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 shadow-xs"
                  >
                    <HopkidIcon name="heart" active={wished} className={`h-4 w-4 ${wished ? 'text-berry' : ''}`} />
                  </button>
                </div>
                <div className="p-4">
                  <Link to={`/product/${p.id}`} className="block truncate text-sm font-extrabold text-ink hover:text-brand">
                    {p.name}
                  </Link>
                  <div className="mt-2 flex items-center justify-between">
                    <span className="text-base font-extrabold text-brand-dark">₹{p.price}</span>
                    <button
                      type="button"
                      onClick={() => addToCart(p, p.sizes[0], p.colors[0]?.name, 1)}
                      className="rounded-full bg-mint px-3 py-1.5 text-[11px] font-extrabold text-brand-dark hover:bg-brand hover:text-white"
                    >
                      Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </ScrollReveal>
      </section>}

      {/* 12. Bestsellers */}
      {bestsellers.length > 0 && <section className="bg-[#FFE4D4]/45 py-12 lg:py-16 border-y border-line">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6">
          <ScrollReveal animation="fade-up" className="flex flex-wrap items-end justify-between gap-4 mb-8">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-widest text-berry">
                Customer Favourites
              </span>
              <h2 className="mt-1.5 text-2xl font-extrabold tracking-tight text-ink sm:text-4xl">
                Little Favourites, Loved by Everyone.
              </h2>
            </div>
            <Link
              to="/shop?sort=bestsellers"
              className="inline-flex items-center gap-1.5 rounded-full bg-brand px-5 py-2 text-xs font-extrabold text-white hover:bg-brand-dark"
            >
              View All Bestsellers <HopkidIcon name="arrowRight" className="h-3.5 w-3.5" />
            </Link>
          </ScrollReveal>

          <ScrollReveal animation="fade-up" staggerChildren={0.1} className="grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-3 lg:grid-cols-4">
            {bestsellers.map((p) => {
              const wished = wishlist.includes(p.id);
              return (
                <div key={p.id} className="group rounded-3xl border border-line bg-white overflow-hidden transition-all hover:-translate-y-1 hover:shadow-xl">
                  <div className="relative aspect-[4/5] bg-surface overflow-hidden">
                    <img
                      src={p.images[0]}
                      alt={p.name}
                      onClick={() => onQuickView(p)}
                      className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105 cursor-pointer"
                    />
                    <span className="absolute left-3 top-3 rounded-full bg-sunshine px-2.5 py-0.5 text-[10px] font-extrabold uppercase text-ink">
                      Bestseller
                    </span>
                    <button
                      type="button"
                      onClick={() => toggleWishlist(p.id)}
                      className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 shadow-xs"
                    >
                      <HopkidIcon name="heart" active={wished} className={`h-4 w-4 ${wished ? 'text-berry' : ''}`} />
                    </button>
                  </div>
                  <div className="p-4">
                    <Link to={`/product/${p.id}`} className="block truncate text-sm font-extrabold text-ink hover:text-brand">
                      {p.name}
                    </Link>
                    <div className="mt-1 flex items-center gap-1 text-xs font-bold text-ink-muted">
                      <RatingWidget rating={p.rating} count={p.reviewCount} />
                    </div>
                    <div className="mt-2 flex items-center justify-between">
                      <span className="text-base font-extrabold text-brand-dark">₹{p.price}</span>
                      <button
                        type="button"
                        onClick={() => addToCart(p, p.sizes[0], p.colors[0]?.name, 1)}
                        className="rounded-full bg-brand px-3 py-1.5 text-[11px] font-extrabold text-white hover:bg-brand-dark"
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
      </section>}

      {/* 13. Customer Reviews and Trust */}
      {rated.length > 0 && <section className="mx-auto max-w-[1440px] px-4 py-12 sm:px-6 lg:py-16">
        <ScrollReveal animation="fade-up" className="text-center max-w-xl mx-auto mb-8">
          <span className="text-xs font-extrabold uppercase tracking-widest text-brand">
            Parents Love Hopkid
          </span>
          <h2 className="mt-1.5 text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">
            Verified Product Ratings
          </h2>
          <p className="mt-1.5 text-xs font-semibold text-ink-muted">
            Live product ratings from Hopkid store catalog
          </p>
        </ScrollReveal>

        <ScrollReveal animation="fade-up" staggerChildren={0.12} className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {rated.map((p) => (
            <div key={p.id} className="rounded-3xl border border-line bg-white p-5 shadow-xs">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1 text-sunshine">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <HopkidIcon key={i} name="star" className="h-4 w-4" />
                  ))}
                </div>
                <span className="rounded-full bg-mint px-2.5 py-0.5 text-[10px] font-extrabold text-brand-dark">
                  {p.rating} / 5 ({p.reviewCount} ratings)
                </span>
              </div>
              <p className="mt-3 text-xs font-bold text-ink">{p.name}</p>
              <p className="mt-1 text-xs text-ink-muted">{p.material}</p>
              <Link to={`/product/${p.id}`} className="mt-3 inline-block text-xs font-extrabold text-brand hover:underline">
                View Product & Details
              </Link>
            </div>
          ))}
        </ScrollReveal>
      </section>}
    </>
  );
};
