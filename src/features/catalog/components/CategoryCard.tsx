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
      className="group flex flex-col overflow-hidden rounded-2xl border border-line bg-white text-center transition-all duration-200 hover:-translate-y-0.5 hover:border-brand hover:shadow-sm"
    >
      <div
        className={`relative flex aspect-square w-full items-center justify-center overflow-hidden ${
          showImage ? 'bg-white' : category.bg
        }`}
      >
        {showImage ? (
          <img
            src={category.image}
            alt={category.name}
            loading="lazy"
            className="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-105"
            onError={() => setImgFailed(true)}
          />
        ) : (
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-white text-brand shadow-2xs transition-transform duration-300 group-hover:scale-105">
            <HopkidIcon name={category.icon} className="h-7 w-7" />
          </div>
        )}
      </div>
      <div className="px-3 py-3">
        <span className="line-clamp-2 text-sm font-bold text-ink">{category.name}</span>
      </div>
    </Link>
  );
};
