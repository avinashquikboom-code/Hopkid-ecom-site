import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { CategoryCard } from '../components/common/CategoryCard';
import {
  DEMO_CATEGORIES,
  fetchStoreBrands,
  fetchStoreCategories,
  type StoreBrand,
} from '../services/storeService';
import type { StoreCategory } from '../types/store';

export const CategoriesPage: React.FC = () => {
  const [categories, setCategories] = useState<StoreCategory[]>(DEMO_CATEGORIES);
  const [brands, setBrands] = useState<StoreBrand[]>([]);

  useEffect(() => {
    document.title = 'Categories & Brands — Hopkid';
    fetchStoreCategories().then(setCategories).catch(() => {});
    fetchStoreBrands().then(setBrands).catch(() => {});
  }, []);

  return (
    <div className="mx-auto max-w-[1440px] space-y-8 px-4 py-5 sm:px-6">
      <div>
        <h1 className="mb-4 text-xl font-extrabold text-ink sm:text-2xl">
          Categories
        </h1>
        <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 lg:grid-cols-4">
          {categories.map((category) => (
            <CategoryCard key={category.id} category={category} />
          ))}
        </div>
      </div>

      {brands.length > 0 && (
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
