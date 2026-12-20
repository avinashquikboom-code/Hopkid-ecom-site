import React, { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { ProductGrid } from '../components/common/ProductGrid';
import { Pagination, SortDropdown } from '../components/common/Selectors';
import { EmptyState } from '../components/common/UIPrimitives';
import { fetchStoreProductsPaginated } from '../services/storeService';
import type { StoreProduct } from '../types/store';

export const SearchPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const q = searchParams.get('q') ?? '';
  const [sortBy, setSortBy] = useState('newest');
  const [page, setPage] = useState(1);
  const [results, setResults] = useState<StoreProduct[]>([]);
  const [total, setTotal] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setPage(1);
  }, [q, sortBy]);

  useEffect(() => {
    document.title = q ? `Search: ${q} — Hopkid` : 'Search — Hopkid';
    let cancelled = false;
    setLoading(true);
    const timer = setTimeout(() => {
      fetchStoreProductsPaginated({
        search: q.trim() || undefined,
        sortBy,
        page,
        limit: 12,
      })
        .then((res) => {
          if (cancelled) return;
          setResults(res.items);
          setTotal(res.meta.total);
          setTotalPages(Math.max(1, res.meta.totalPages || 1));
        })
        .finally(() => {
          if (!cancelled) setLoading(false);
        });
    }, 200);
    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [q, sortBy, page]);

  return (
    <div className="mx-auto max-w-[1440px] px-4 py-6 sm:px-6">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold text-ink">
            {q ? `Search results for "${q}"` : 'All Products'}
          </h1>
          <p className="text-xs font-semibold text-ink-muted">
            {loading ? 'Searching...' : `${total} matching products`}
          </p>
        </div>
        <SortDropdown value={sortBy} onChange={setSortBy} />
      </div>

      {!loading && results.length === 0 ? (
        <EmptyState
          icon="search"
          title="No products matched your search"
          subtitle="Try searching a different product name, category, or brand."
          actionLabel="Browse All"
          onAction={() => navigate('/shop')}
        />
      ) : (
        <div className="space-y-6">
          <ProductGrid products={results} />
          <Pagination page={page} totalPages={totalPages} onPageChange={setPage} />
        </div>
      )}
    </div>
  );
};
