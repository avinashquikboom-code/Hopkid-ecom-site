import React from 'react';
import { Link } from 'react-router-dom';
import type { StoreCategory } from '@/features/catalog/types';
import { HopkidIcon } from '@/components/ui/HopkidIcon';

export const CategoryCard: React.FC<{ category: StoreCategory }> = ({
  category,
}) => (
  <Link
    to={`/shop?category=${category.id}`}
    className={`group flex flex-col items-center justify-center gap-3 rounded-2xl border border-line p-5 text-center transition-all duration-200 hover:-translate-y-0.5 hover:border-brand hover:shadow-sm ${category.bg}`}
  >
    <div className="flex h-13 w-13 items-center justify-center rounded-full bg-white text-brand shadow-2xs transition-transform group-hover:scale-105">
      <HopkidIcon name={category.icon} className="h-6 w-6" />
    </div>
    <span className="text-sm font-bold text-ink">{category.name}</span>
  </Link>
);
