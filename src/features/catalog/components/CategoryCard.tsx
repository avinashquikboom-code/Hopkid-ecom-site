import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import type { StoreCategory } from '@/features/catalog/types';
import { HopkidIcon } from '@/components/ui/HopkidIcon';

export const CategoryCard: React.FC<{ category: StoreCategory }> = ({
  category,
}) => {
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    setImgFailed(false);
  }, [category.image]);

  const showImage = Boolean(category.image && !imgFailed);

  return (
    <Link
      to={`/shop?category=${encodeURIComponent(category.id)}`}
      className={`group flex flex-col items-center justify-center gap-3 rounded-2xl border border-line p-5 text-center transition-all duration-200 hover:-translate-y-0.5 hover:border-brand hover:shadow-sm ${category.bg}`}
    >
      <div className="flex h-20 w-20 items-center justify-center overflow-hidden rounded-2xl bg-white text-brand shadow-2xs transition-transform duration-300 group-hover:scale-105 sm:h-24 sm:w-24">
        {showImage ? (
          <img
            src={category.image}
            alt={category.name}
            loading="lazy"
            className="h-full w-full object-cover"
            onError={() => setImgFailed(true)}
          />
        ) : (
          <HopkidIcon name={category.icon} className="h-8 w-8" />
        )}
      </div>
      <span className="text-sm font-bold text-ink">{category.name}</span>
    </Link>
  );
};
