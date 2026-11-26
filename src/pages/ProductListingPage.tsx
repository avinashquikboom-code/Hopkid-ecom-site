import React, { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { HopkidIcon } from '../components/HopkidIcon';
import { ProductGrid } from '../components/common/ProductGrid';
import { Pagination, SortDropdown } from '../components/common/Selectors';
import { EmptyState } from '../components/common/UIPrimitives';
import { DEMO_CATEGORIES, DEMO_PRODUCTS } from '../services/storeService';

const SIZES = ['All', '1–2 Y', '3–4 Y', '5–6 Y', '7–8 Y', '0–6 M'];
const AGES = ['All', '0–2 Years', '2–5 Years', '3–4 Years', '5–6 Years', '7–8 Years'];

export const ProductListingPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCat = searchParams.get('category') || 'all';
  const initialAge = searchParams.get('age') || 'All';
  const initialBrand = searchParams.get('brand') || 'All';

  const [category, setCategory] = useState(initialCat);
  const [size, setSize] = useState('All');
  const [age, setAge] = useState(initialAge);
  const [brand, setBrand] = useState(initialBrand);
  const [maxPrice, setMaxPrice] = useState(2000);
  const [inStockOnly, setInStockOnly] = useState(false);
  const [minDiscount, setMinDiscount] = useState(0);
  const [sortBy, setSortBy] = useState('popular');
  const [page, setPage] = useState(1);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  useEffect(() => {
    setCategory(searchParams.get('category') || 'all');
    setAge(searchParams.get('age') || 'All');
    setBrand(searchParams.get('brand') || 'All');
    setPage(1);
    document.title = 'Shop Kids Collection — Hopkid';
  }, [searchParams]);

  const brands = useMemo(
    () => ['All', ...Array.from(new Set(DEMO_PRODUCTS.map((p) => p.brand)))],
    []
  );

  const filtered = useMemo(() => {
    let list = DEMO_PRODUCTS.filter((p) => {
      if (category !== 'all' && p.category !== category) return false;
      if (size !== 'All' && !p.sizes.includes(size)) return false;
      if (age !== 'All' && p.ageGroup !== age) return false;
      if (brand !== 'All' && p.brand !== brand) return false;
      if (p.price > maxPrice) return false;
      if (inStockOnly && !p.inStock) return false;
      if (p.discountPercent < minDiscount) return false;
      return true;
    });

    if (sortBy === 'price_asc') list = [...list].sort((a, b) => a.price - b.price);
    if (sortBy === 'price_desc') list = [...list].sort((a, b) => b.price - a.price);
    if (sortBy === 'discount')
      list = [...list].sort((a, b) => b.discountPercent - a.discountPercent);
    return list;
  }, [category, size, age, brand, maxPrice, inStockOnly, minDiscount, sortBy]);

  const pageSize = 8;
  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const paginated = filtered.slice((page - 1) * pageSize, page * pageSize);

  const resetFilters = () => {
    setCategory('all');
    setSize('All');
    setAge('All');
    setBrand('All');
    setMaxPrice(2000);
    setInStockOnly(false);
    setMinDiscount(0);
    setSearchParams({});
  };

  const filterControls = (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <h3 className="text-base font-extrabold text-[#171322]">Filters</h3>
        <button
          type="button"
          onClick={resetFilters}
          className="text-xs font-bold text-[#6A0DAD] hover:underline"
        >
          Reset
        </button>
      </div>

      <div>
        <label className="text-xs font-extrabold uppercase text-[#6B7280]">
          Category
        </label>
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="mt-1.5 h-10 w-full rounded-xl border border-[#E8E5EF] bg-white px-3 text-xs font-bold"
        >
          <option value="all">All Categories</option>
          {DEMO_CATEGORIES.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="text-xs font-extrabold uppercase text-[#6B7280]">
          Size
        </label>
        <div className="mt-2 flex flex-wrap gap-1.5">
          {SIZES.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setSize(s)}
              className={`rounded-lg border px-2.5 py-1 text-xs font-bold ${
                size === s
                  ? 'border-[#6A0DAD] bg-[#6A0DAD] text-white'
                  : 'border-[#E8E5EF] bg-white text-[#171322]'
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      <div>
        <label className="text-xs font-extrabold uppercase text-[#6B7280]">
          Age Group
        </label>
        <select
          value={age}
          onChange={(e) => setAge(e.target.value)}
          className="mt-1.5 h-10 w-full rounded-xl border border-[#E8E5EF] bg-white px-3 text-xs font-bold"
        >
          {AGES.map((a) => (
            <option key={a} value={a}>
              {a}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="text-xs font-extrabold uppercase text-[#6B7280]">
          Brand
        </label>
        <select
          value={brand}
          onChange={(e) => setBrand(e.target.value)}
          className="mt-1.5 h-10 w-full rounded-xl border border-[#E8E5EF] bg-white px-3 text-xs font-bold"
        >
          {brands.map((b) => (
            <option key={b} value={b}>
              {b}
            </option>
          ))}
        </select>
      </div>

      <div>
        <div className="flex justify-between text-xs font-extrabold text-[#6B7280]">
          <span>MAX PRICE</span>
          <span className="text-[#6A0DAD]">₹{maxPrice}</span>
        </div>
        <input
          type="range"
          min={300}
          max={2000}
          step={100}
          value={maxPrice}
          onChange={(e) => setMaxPrice(Number(e.target.value))}
          className="mt-2 w-full accent-[#6A0DAD]"
        />
      </div>

      <div>
        <label className="text-xs font-extrabold uppercase text-[#6B7280]">
          Minimum Discount
        </label>
        <select
          value={minDiscount}
          onChange={(e) => setMinDiscount(Number(e.target.value))}
          className="mt-1.5 h-10 w-full rounded-xl border border-[#E8E5EF] bg-white px-3 text-xs font-bold"
        >
          <option value={0}>Any Discount</option>
          <option value={20}>20% OFF or more</option>
          <option value={30}>30% OFF or more</option>
        </select>
      </div>

      <label className="flex items-center gap-2 text-xs font-bold text-[#171322]">
        <input
          type="checkbox"
          checked={inStockOnly}
          onChange={(e) => setInStockOnly(e.target.checked)}
          className="accent-[#6A0DAD]"
        />
        In Stock Only
      </label>
    </div>
  );

  return (
    <div className="mx-auto max-w-[1440px] px-4 py-6 sm:px-6">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold text-[#171322] sm:text-3xl">
            {category === 'all'
              ? 'All Kids Fashion & Toys'
              : `${DEMO_CATEGORIES.find((c) => c.id === category)?.name ?? category} Collection`}
          </h1>
          <p className="mt-1 text-xs font-semibold text-[#6B7280]">
            Showing {filtered.length} products
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => setMobileFiltersOpen(true)}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#E8E5EF] bg-white px-3.5 py-2 text-xs font-bold text-[#171322] lg:hidden"
          >
            <HopkidIcon name="filter" className="h-4 w-4 text-[#6A0DAD]" />
            Filters
          </button>
          <SortDropdown value={sortBy} onChange={setSortBy} />
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        <aside className="hidden lg:col-span-3 lg:block">
          <div className="sticky top-24 rounded-2xl border border-[#E8E5EF] bg-white p-5 shadow-2xs">
            {filterControls}
          </div>
        </aside>

        <div className="lg:col-span-9">
          {paginated.length === 0 ? (
            <EmptyState
              icon="boys"
              title="No matching styles"
              subtitle="Try adjusting your filters to discover more kids wear."
              actionLabel="Reset Filters"
              onAction={resetFilters}
            />
          ) : (
            <>
              <ProductGrid
                products={paginated}
                columnsClass="grid-cols-2 md:grid-cols-3 xl:grid-cols-4"
              />
              <Pagination
                page={page}
                totalPages={totalPages}
                onPageChange={setPage}
              />
            </>
          )}
        </div>
      </div>

      {mobileFiltersOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-[#171322]/45 lg:hidden">
          <div className="h-full w-80 overflow-y-auto bg-white p-5 shadow-2xl">
            <div className="mb-4 flex items-center justify-between border-b border-[#E8E5EF] pb-3">
              <span className="text-base font-extrabold">Filter Products</span>
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                className="rounded-lg p-1 text-[#6B7280]"
              >
                <HopkidIcon name="close" className="h-5 w-5" />
              </button>
            </div>
            {filterControls}
          </div>
        </div>
      )}
    </div>
  );
};
