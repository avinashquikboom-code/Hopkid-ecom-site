import React, { useEffect, useMemo, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { ProductGrid } from '../components/common/ProductGrid';
import { SortDropdown } from '../components/common/Selectors';
import { EmptyState } from '../components/common/UIPrimitives';
import { DEMO_PRODUCTS } from '../services/storeService';

export const SearchPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const q = searchParams.get('q') ?? '';
  const [sortBy, setSortBy] = useState('popular');

  useEffect(() => {
    document.title = q ? `Search: ${q} — Hopkid` : 'Search — Hopkid';
  }, [q]);

  const results = useMemo(() => {
    const clean = q.trim().toLowerCase();
    let list = clean
      ? DEMO_PRODUCTS.filter(
          (p) =>
            p.name.toLowerCase().includes(clean) ||
            p.category.toLowerCase().includes(clean) ||
            p.brand.toLowerCase().includes(clean)
        )
      : DEMO_PRODUCTS;
    if (sortBy === 'price_asc') list = [...list].sort((a, b) => a.price - b.price);
    if (sortBy === 'price_desc') list = [...list].sort((a, b) => b.price - a.price);
    return list;
  }, [q, sortBy]);

  return (
    <div className="mx-auto max-w-[1440px] px-4 py-6 sm:px-6">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold text-[#242424]">
            {q ? `Search results for "${q}"` : 'All Products'}
          </h1>
          <p className="text-xs font-semibold text-[#545454]">
            {results.length} matching products
          </p>
        </div>
        <SortDropdown value={sortBy} onChange={setSortBy} />
      </div>

      {results.length === 0 ? (
        <EmptyState
          icon="search"
          title="No products matched your search"
          subtitle="Try searching for Dino, Hoodie, Dress, or Romper."
          actionLabel="Browse All"
          onAction={() => navigate('/shop')}
        />
      ) : (
        <ProductGrid products={results} />
      )}
    </div>
  );
};
