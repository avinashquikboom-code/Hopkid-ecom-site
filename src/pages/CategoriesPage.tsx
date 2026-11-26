import React, { useEffect } from 'react';
import { CategoryCard } from '../components/common/CategoryCard';
import { DEMO_CATEGORIES } from '../services/storeService';

export const CategoriesPage: React.FC = () => {
  useEffect(() => {
    document.title = 'Categories — Hopkid';
  }, []);

  return (
    <div className="mx-auto max-w-[1440px] px-4 py-5 sm:px-6">
      <h1 className="mb-4 text-xl font-extrabold text-[#171322] sm:text-2xl">
        Categories
      </h1>
      <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 lg:grid-cols-4">
        {DEMO_CATEGORIES.map((category) => (
          <CategoryCard key={category.id} category={category} />
        ))}
      </div>
    </div>
  );
};
