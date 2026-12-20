import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { HopkidIcon } from '../components/HopkidIcon';
import { ProductGrid } from '../components/common/ProductGrid';
import { Pagination, SortDropdown } from '../components/common/Selectors';
import { EmptyState } from '../components/common/UIPrimitives';
import {
  DEMO_CATEGORIES,
  fetchStoreBrands,
  fetchStoreCategories,
  fetchStoreProductsPaginated,
  type StoreBrand,
} from '../services/storeService';
import type { StoreCategory, StoreProduct } from '../types/store';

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
  const [maxPrice, setMaxPrice] = useState(5000);
  const [inStockOnly, setInStockOnly] = useState(false);
  const [minDiscount, setMinDiscount] = useState(0);
  const [sortBy, setSortBy] = useState('newest');
  const [page, setPage] = useState(1);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [categories, setCategories] = useState<StoreCategory[]>(DEMO_CATEGORIES);
  const [storeBrands, setStoreBrands] = useState<StoreBrand[]>([]);
  const [paginated, setPaginated] = useState<StoreProduct[]>([]);
  const [totalProducts, setTotalProducts] = useState(0);
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    fetchStoreCategories().then(setCategories).catch(() => {});
    fetchStoreBrands().then(setStoreBrands).catch(() => {});
  }, []);

  useEffect(() => {
    setCategory(searchParams.get('category') || 'all');
    setAge(searchParams.get('age') || 'All');
    setBrand(searchParams.get('brand') || 'All');
    setPage(1);
    document.title = 'Shop Kids Collection — Hopkid';
  }, [searchParams]);

  useEffect(() => {
    let cancelled = false;
    fetchStoreProductsPaginated({
      page,
      limit: 12,
      categoryId: category !== 'all' ? category : undefined,
      brandId: brand !== 'All' ? brand : undefined,
      maxPrice: maxPrice < 5000 ? maxPrice : undefined,
      availability: inStockOnly ? 'in_stock' : undefined,
      sortBy: sortBy === 'popular' ? 'newest' : sortBy,
    })
      .then((res) => {
        if (cancelled) return;
        const filteredLocal = res.items.filter((p) => {
          if (size !== 'All' && !p.sizes.includes(size)) return false;
          if (age !== 'All' && p.ageGroup !== age) return false;
          if (p.discountPercent < minDiscount) return false;
          return true;
        });
        setPaginated(filteredLocal);
        setTotalProducts(res.meta.total);
        setTotalPages(Math.max(1, res.meta.totalPages || 1));
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [category, brand, maxPrice, inStockOnly, sortBy, page, size, age, minDiscount]);

  const brands = ['All', ...storeBrands.map((b) => b.name)];
  const filtered = paginated;

  const resetFilters = () => {
    setCategory('all');
    setSize('All');
    setAge('All');
    setBrand('All');
    setMaxPrice(5000);
    setInStockOnly(false);
    setMinDiscount(0);
    setPage(1);
    setSearchParams({});
  };

  const filterControls = (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <h3 className="text-base font-extrabold text-ink">Filters</h3>
        <button
          type="button"
          onClick={resetFilters}
          className="text-xs font-bold text-brand hover:underline"
        >
          Reset
        </button>
      </div>

      <div>
        <label className="text-xs font-extrabold uppercase text-ink-muted">
          Category
        </label>
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="mt-1.5 h-10 w-full rounded-xl border border-line bg-white px-3 text-xs font-bold"
        >
          <option value="all">All Categories</option>
          {categories.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="text-xs font-extrabold uppercase text-ink-muted">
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
                  ? 'border-brand bg-brand text-white'
                  : 'border-line bg-white text-ink'
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      <div>
        <label className="text-xs font-extrabold uppercase text-ink-muted">
          Age Group
        </label>
        <select
          value={age}
          onChange={(e) => setAge(e.target.value)}
          className="mt-1.5 h-10 w-full rounded-xl border border-line bg-white px-3 text-xs font-bold"
        >
          {AGES.map((a) => (
            <option key={a} value={a}>
              {a}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="text-xs font-extrabold uppercase text-ink-muted">
          Brand
        </label>
        <select
          value={brand}
          onChange={(e) => setBrand(e.target.value)}
          className="mt-1.5 h-10 w-full rounded-xl border border-line bg-white px-3 text-xs font-bold"
        >
          {brands.map((b) => (
            <option key={b} value={b}>
              {b}
            </option>
          ))}
        </select>
      </div>

      <div>
        <div className="flex justify-between text-xs font-extrabold text-ink-muted">
          <span>MAX PRICE</span>
          <span className="text-brand">₹{maxPrice}</span>
        </div>
        <input
          type="range"
          min={300}
          max={2000}
          step={100}
          value={maxPrice}
          onChange={(e) => setMaxPrice(Number(e.target.value))}
          className="mt-2 w-full accent-brand"
        />
      </div>

      <div>
        <label className="text-xs font-extrabold uppercase text-ink-muted">
          Minimum Discount
        </label>
        <select
          value={minDiscount}
          onChange={(e) => setMinDiscount(Number(e.target.value))}
          className="mt-1.5 h-10 w-full rounded-xl border border-line bg-white px-3 text-xs font-bold"
        >
          <option value={0}>Any Discount</option>
          <option value={20}>20% OFF or more</option>
          <option value={30}>30% OFF or more</option>
        </select>
      </div>

      <label className="flex items-center gap-2 text-xs font-bold text-ink">
        <input
          type="checkbox"
          checked={inStockOnly}
          onChange={(e) => setInStockOnly(e.target.checked)}
          className="accent-brand"
        />
        In Stock Only
      </label>
    </div>
  );

  return (
    <div className="mx-auto max-w-[1440px] px-4 py-6 sm:px-6">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold text-ink sm:text-3xl">
            {category === 'all'
              ? 'All Kids Fashion & Toys'
              : `${categories.find((c) => c.id === category || c.slug === category)?.name ?? category} Collection`}
          </h1>
          <p className="mt-1 text-xs font-semibold text-ink-muted">
            Showing {totalProducts || filtered.length} products
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => setMobileFiltersOpen(true)}
            className="inline-flex items-center gap-1.5 rounded-xl border border-line bg-white px-3.5 py-2 text-xs font-bold text-ink lg:hidden"
          >
            <HopkidIcon name="filter" className="h-4 w-4 text-brand" />
            Filters
          </button>
          <SortDropdown value={sortBy} onChange={setSortBy} />
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        <aside className="hidden lg:col-span-3 lg:block">
          <div className="sticky top-24 rounded-2xl border border-line bg-white p-5 shadow-2xs">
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
        <div className="fixed inset-0 z-50 flex justify-end bg-ink/45 lg:hidden">
          <div className="h-full w-80 overflow-y-auto bg-white p-5 shadow-2xl">
            <div className="mb-4 flex items-center justify-between border-b border-line pb-3">
              <span className="text-base font-extrabold">Filter Products</span>
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                className="rounded-lg p-1 text-ink-muted"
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
