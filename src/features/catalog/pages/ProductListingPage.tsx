import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { HopkidIcon } from '@/components/ui/HopkidIcon';
import { ProductGrid } from '@/features/catalog/components/ProductGrid';
import { Pagination, SortDropdown } from '@/components/ui/Selectors';
import { EmptyState } from '@/components/ui/UIPrimitives';
import { fetchStoreBrands, fetchStoreCategories, fetchStoreProductsPaginated } from '@/features/catalog/api';
import { useQuery } from '@/hooks/useQuery';
import type { StoreProduct } from '@/features/catalog/types';

/** "All", the values on this page of products, and the current choice. */
const filterOptions = (values: string[], selected: string) =>
  Array.from(new Set(['All', selected, ...values.filter(Boolean)]));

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
  const [sortBy, setSortBy] = useState(searchParams.get('sort') || 'newest');
  const [page, setPage] = useState(1);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const categories = useQuery(fetchStoreCategories, []).data ?? [];
  const storeBrands = useQuery(fetchStoreBrands, []).data ?? [];
  const [pageItems, setPageItems] = useState<StoreProduct[]>([]);
  const [totalProducts, setTotalProducts] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    setCategory(searchParams.get('category') || 'all');
    setAge(searchParams.get('age') || 'All');
    setBrand(searchParams.get('brand') || 'All');
    setSortBy(searchParams.get('sort') || 'newest');
    setPage(1);
    document.title = 'Shop Kids Collection — Hopkid';
  }, [searchParams]);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(null);
    fetchStoreProductsPaginated({
      page,
      limit: 12,
      categoryId: category !== 'all' ? category : undefined,
      brandId: brand !== 'All' ? brand : undefined,
      maxPrice: maxPrice < 5000 ? maxPrice : undefined,
      availability: inStockOnly ? 'in_stock' : undefined,
      bestSeller: sortBy === 'bestsellers' || undefined,
      sortBy: sortBy === 'bestsellers' ? 'newest' : sortBy,
    })
      .then((res) => {
        if (cancelled) return;
        setPageItems(res.items);
        setTotalProducts(res.meta.total);
        setTotalPages(Math.max(1, res.meta.totalPages || 1));
      })
      .catch((err: unknown) => {
        if (cancelled) return;
        setPageItems([]);
        setTotalProducts(0);
        setError(err instanceof Error ? err.message : 'Unable to load products.');
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [category, brand, maxPrice, inStockOnly, sortBy, page]);

  // The API has no size, age or discount filter, so these apply to the loaded page.
  const paginated = pageItems.filter(
    (p) =>
      (size === 'All' || p.sizes.includes(size)) &&
      (age === 'All' || p.ageGroup === age) &&
      p.discountPercent >= minDiscount
  );
  const sizes = filterOptions(pageItems.flatMap((p) => p.sizes), size);
  const ages = filterOptions(pageItems.map((p) => p.ageGroup), age);
  // Links use a slug, while the dropdowns use ids.
  const categoryValue = categories.find((c) => c.id === category || c.slug === category)?.id ?? category;
  const brandValue = storeBrands.find((b) => b.id === brand || b.slug === brand)?.id ?? brand;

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
          value={categoryValue}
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
          {sizes.map((s) => (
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
          {ages.map((a) => (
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
          value={brandValue}
          onChange={(e) => setBrand(e.target.value)}
          className="mt-1.5 h-10 w-full rounded-xl border border-line bg-white px-3 text-xs font-bold"
        >
          <option value="All">All</option>
          {storeBrands.map((b) => (
            <option key={b.id} value={b.id}>
              {b.name}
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
          max={5000}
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
            Showing {totalProducts} products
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
          {loading && paginated.length === 0 ? (
            <p role="status" className="py-14 text-center text-sm font-bold text-ink-muted">
              Loading products…
            </p>
          ) : error ? (
            <EmptyState
              icon="search"
              title="We couldn't load our products"
              subtitle={error}
              actionLabel="Reset Filters"
              onAction={resetFilters}
            />
          ) : paginated.length === 0 ? (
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
