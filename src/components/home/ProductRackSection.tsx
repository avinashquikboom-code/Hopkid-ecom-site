import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { DEMO_PRODUCTS } from '../../services/storeService';
import { useStore } from '../../context/StoreContext';
import type { StoreProduct } from '../../types/store';
import { HopkidIcon } from '../HopkidIcon';
import { ScrollReveal } from '../common/ScrollReveal';

const FILTER_CHIPS = [
  'All Products',
  'Boys',
  'Girls',
  'Baby',
  'Dresses',
  'Shirts',
  'T-Shirts',
  'Bottomwear',
  'Ethnic Wear',
  'Party Wear',
  'Footwear',
  'Accessories',
];

export const ProductRackSection: React.FC<{ onQuickView: (p: StoreProduct) => void }> = ({
  onQuickView,
}) => {
  const { addToCart, toggleWishlist, wishlist } = useStore();
  const [selectedChip, setSelectedChip] = useState('All Products');
  const [sortBy, setSortBy] = useState('featured');
  const [ageFilter, setAgeFilter] = useState('');
  const [maxPrice, setMaxPrice] = useState<number>(5000);

  const filtered = useMemo(() => {
    let list = [...DEMO_PRODUCTS];
    if (selectedChip !== 'All Products') {
      const q = selectedChip.toLowerCase();
      list = list.filter(
        (p) =>
          p.category.toLowerCase().includes(q) ||
          p.name.toLowerCase().includes(q) ||
          (q === 'dresses' && p.name.toLowerCase().includes('dress')) ||
          (q === 't-shirts' && p.name.toLowerCase().includes('t-shirt')) ||
          (q === 'party wear' && p.category === 'girls')
      );
    }
    if (ageFilter) {
      list = list.filter((p) => p.ageGroup.toLowerCase().includes(ageFilter.toLowerCase()));
    }
    list = list.filter((p) => p.price <= maxPrice);

    if (sortBy === 'price-asc') list.sort((a, b) => a.price - b.price);
    else if (sortBy === 'price-desc') list.sort((a, b) => b.price - a.price);
    else if (sortBy === 'discount') list.sort((a, b) => b.discountPercent - a.discountPercent);
    return list;
  }, [selectedChip, sortBy, ageFilter, maxPrice]);

  return (
    <section className="mx-auto max-w-[1440px] px-4 py-12 sm:px-6 lg:py-16">
      <ScrollReveal animation="fade-up" className="flex flex-wrap items-end justify-between gap-4 mb-6">
        <div>
          <span className="text-xs font-extrabold uppercase tracking-widest text-[#3BA38B]">
            The Hopkid Store
          </span>
          <h2 className="mt-1.5 text-2xl font-extrabold tracking-tight text-[#242424] sm:text-4xl">
            Every Little Favourite, In One Place.
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 text-xs">
          <select
            value={ageFilter}
            onChange={(e) => setAgeFilter(e.target.value)}
            className="rounded-full border border-[#EBEBEB] bg-white px-3.5 py-2 font-bold text-[#242424]"
          >
            <option value="">All Ages</option>
            <option value="1–2">1–2 Years</option>
            <option value="3–4">3–4 Years</option>
            <option value="5–6">5–6 Years</option>
            <option value="7–8">7–8 Years</option>
          </select>

          <select
            value={maxPrice}
            onChange={(e) => setMaxPrice(Number(e.target.value))}
            className="rounded-full border border-[#EBEBEB] bg-white px-3.5 py-2 font-bold text-[#242424]"
          >
            <option value={5000}>Any Price</option>
            <option value={600}>Under ₹600</option>
            <option value={1000}>Under ₹1,000</option>
            <option value={2000}>Under ₹2,000</option>
          </select>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="rounded-full border border-[#EBEBEB] bg-white px-3.5 py-2 font-bold text-[#242424]"
          >
            <option value="featured">Sort: Featured</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="discount">Highest Discount</option>
          </select>
        </div>
      </ScrollReveal>

      {/* Filter Chips */}
      <div className="flex gap-2 overflow-x-auto pb-4 mb-6">
        {FILTER_CHIPS.map((chip) => (
          <button
            key={chip}
            type="button"
            onClick={() => setSelectedChip(chip)}
            className={`shrink-0 rounded-full px-4 py-1.5 text-xs font-extrabold transition-all cursor-pointer ${
              selectedChip === chip
                ? 'bg-[#3BA38B] text-white shadow-xs'
                : 'border border-[#EBEBEB] bg-white text-[#545454] hover:border-[#3BA38B] hover:text-[#057A70]'
            }`}
          >
            {chip}
          </button>
        ))}
      </div>

      {/* Product Grid */}
      {filtered.length === 0 ? (
        <div className="rounded-3xl border border-[#EBEBEB] bg-white py-14 text-center">
          <p className="text-base font-extrabold text-[#242424]">No styles match your current filters.</p>
          <button
            type="button"
            onClick={() => {
              setSelectedChip('All Products');
              setAgeFilter('');
              setMaxPrice(5000);
            }}
            className="mt-3 rounded-full bg-[#3BA38B] px-5 py-2 text-xs font-extrabold text-white"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <ScrollReveal animation="fade-up" staggerChildren={0.08} className="grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-3 lg:grid-cols-4">
          {filtered.map((p) => {
            const wished = wishlist.includes(p.id);
            const badge = p.isNewArrival ? 'New' : p.isBestSeller ? 'Bestseller' : p.discountPercent > 0 ? 'Sale' : null;

            return (
              <div
                key={p.id}
                className="group flex flex-col overflow-hidden rounded-3xl border border-[#EBEBEB] bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="relative aspect-[4/5] overflow-hidden bg-[#F8F8F8]">
                  <img
                    src={p.images[0]}
                    alt={p.name}
                    onClick={() => onQuickView(p)}
                    className="h-full w-full object-cover object-top transition-all duration-500 group-hover:scale-105 cursor-pointer"
                  />
                  {p.images[1] && (
                    <img
                      src={p.images[1]}
                      alt=""
                      onClick={() => onQuickView(p)}
                      className="absolute inset-0 h-full w-full object-cover object-top opacity-0 transition-opacity duration-500 group-hover:opacity-100 cursor-pointer"
                    />
                  )}

                  {badge && (
                    <span
                      className={`absolute left-3 top-3 rounded-full px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider ${
                        badge === 'Sale'
                          ? 'bg-[#A7144C] text-white'
                          : badge === 'Bestseller'
                          ? 'bg-[#FABF14] text-[#242424]'
                          : 'bg-[#3BA38B] text-white'
                      }`}
                    >
                      {badge}
                    </span>
                  )}

                  <button
                    type="button"
                    onClick={() => toggleWishlist(p.id)}
                    aria-label="Toggle wishlist"
                    className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 shadow-xs transition-transform hover:scale-110"
                  >
                    <HopkidIcon name="heart" active={wished} className={`h-4 w-4 ${wished ? 'text-[#A7144C]' : 'text-[#242424]'}`} />
                  </button>

                  <div className="absolute inset-x-3 bottom-3 flex gap-2 opacity-0 translate-y-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0">
                    <button
                      type="button"
                      onClick={() => onQuickView(p)}
                      className="flex-1 rounded-full bg-white/95 py-2 text-[11px] font-extrabold text-[#242424] shadow-md hover:bg-[#EBF7F4]"
                    >
                      Quick View
                    </button>
                    <button
                      type="button"
                      onClick={() => addToCart(p, p.sizes[0], p.colors[0]?.name, 1)}
                      className="flex-1 rounded-full bg-[#3BA38B] py-2 text-[11px] font-extrabold text-white shadow-md hover:bg-[#057A70]"
                    >
                      Quick Add
                    </button>
                  </div>
                </div>

                <div className="flex flex-1 flex-col justify-between p-4">
                  <div>
                    <p className="text-[11px] font-bold text-[#545454]">{p.brand}</p>
                    <Link
                      to={`/product/${p.id}`}
                      className="mt-0.5 block text-sm font-extrabold text-[#242424] line-clamp-1 hover:text-[#3BA38B]"
                    >
                      {p.name}
                    </Link>
                    <div className="mt-1.5 flex items-center gap-1.5">
                      {p.colors.map((c) => (
                        <span
                          key={c.name}
                          title={c.name}
                          className="h-3 w-3 rounded-full border border-black/15"
                          style={{ backgroundColor: c.hex }}
                        />
                      ))}
                      <span className="ml-1 text-[10px] font-bold text-[#545454]">
                        {p.sizes.slice(0, 3).join(' · ')}
                      </span>
                    </div>
                  </div>

                  <div className="mt-3 flex items-center gap-2">
                    <span className="text-base font-extrabold text-[#057A70]">₹{p.price}</span>
                    {p.originalPrice > p.price && (
                      <span className="text-xs line-through text-[#545454]">₹{p.originalPrice}</span>
                    )}
                    {p.discountPercent > 0 && (
                      <span className="text-[11px] font-extrabold text-[#A7144C]">
                        ({p.discountPercent}% OFF)
                      </span>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </ScrollReveal>
      )}
    </section>
  );
};
