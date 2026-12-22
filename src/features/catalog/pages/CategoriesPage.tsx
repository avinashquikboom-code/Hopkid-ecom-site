import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { CategoryCard } from '@/features/catalog/components/CategoryCard';
import { EmptyState } from '@/components/ui/UIPrimitives';
import { fetchStoreBrands, fetchStoreCategories } from '@/features/catalog/api';
import { useQuery } from '@/hooks/useQuery';

export const CategoriesPage: React.FC = () => {
  const { data: categories, error, reload } = useQuery(fetchStoreCategories, []);
  const { data: brands } = useQuery(fetchStoreBrands, []);

  useEffect(() => {
    document.title = 'Categories & Brands — Hopkid';
  }, []);

  return (
    <div className="mx-auto max-w-[1440px] space-y-8 px-4 py-5 sm:px-6">
      <div>
        <h1 className="mb-4 text-xl font-extrabold text-ink sm:text-2xl">
          Categories
        </h1>
        {error && (
          <EmptyState
            icon="category"
            title="We couldn't load the categories"
            subtitle={error.message}
            actionLabel="Try Again"
            onAction={reload}
          />
        )}
        <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 lg:grid-cols-4">
          {categories?.map((category) => (
            <CategoryCard key={category.id} category={category} />
          ))}
        </div>
      </div>

      {brands && brands.length > 0 && (
        <div>
          <h2 className="mb-4 text-lg font-extrabold text-ink sm:text-xl">
            Shop by Brand
          </h2>
          <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 lg:grid-cols-5">
            {brands.map((brand) => (
              <Link
                key={brand.id}
                to={`/shop?brand=${encodeURIComponent(brand.id)}`}
                className="flex flex-col items-center justify-center gap-2 rounded-2xl border border-[#EBEBEB] bg-white p-4 text-center transition-colors hover:border-[#3BA38B]"
              >
                {brand.logoUrl ? (
                  <img
                    src={brand.logoUrl}
                    alt={brand.name}
                    loading="lazy"
                    className="h-12 w-12 rounded-xl object-contain"
                  />
                ) : (
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#EBF7F4] text-base font-extrabold text-[#3BA38B]">
                    {brand.name.slice(0, 2).toUpperCase()}
                  </div>
                )}
                <span className="text-sm font-bold text-ink">{brand.name}</span>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
