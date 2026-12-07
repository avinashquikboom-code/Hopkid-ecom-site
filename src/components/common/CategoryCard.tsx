import React from 'react';
import { Link } from 'react-router-dom';
import type { StoreCategory } from '../../types/store';
import { HopkidIcon } from '../HopkidIcon';

export const CategoryCard: React.FC<{ category: StoreCategory }> = ({
  category,
}) => (
  <Link
    to={`/shop?category=${category.id}`}
    className={`group flex flex-col items-center justify-center gap-3 rounded-2xl border border-[#EBEBEB] p-5 text-center transition-all duration-200 hover:-translate-y-0.5 hover:border-[#3AA08B] hover:shadow-sm ${category.bg}`}
  >
    <div className="flex h-13 w-13 items-center justify-center rounded-full bg-white text-[#3BA38B] shadow-2xs transition-transform group-hover:scale-105">
      <HopkidIcon name={category.icon} className="h-6 w-6" />
    </div>
    <span className="text-sm font-bold text-[#242424]">{category.name}</span>
  </Link>
);
