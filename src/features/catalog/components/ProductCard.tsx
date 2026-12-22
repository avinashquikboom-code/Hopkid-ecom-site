import React from 'react';
import { Link } from 'react-router-dom';
import { useStore } from '@/store/StoreContext';
import type { StoreProduct } from '@/features/catalog/types';
import {
  ProductPrice,
  RatingWidget,
  WishlistButton,
} from '@/components/ui/UIPrimitives';

export const ProductCard: React.FC<{ product: StoreProduct }> = ({ product }) => {
  const { wishlist, toggleWishlist } = useStore();
  const isFav = wishlist.includes(product.id);

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-line bg-white shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md">
      <Link
        to={`/product/${product.id}`}
        className="relative aspect-square overflow-hidden bg-surface"
      >
        <img
          src={product.images[0]}
          alt={product.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
        {product.discountLabel && (
          <span className="absolute bottom-2.5 left-2.5 rounded-md bg-[#DB1215] px-2 py-0.5 text-[10px] font-extrabold text-white shadow-2xs">
            {product.discountLabel}
          </span>
        )}
        <div className="absolute top-2.5 right-2.5">
          <WishlistButton
            active={isFav}
            className="h-8 w-8"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              toggleWishlist(product.id);
            }}
          />
        </div>
      </Link>

      <div className="flex flex-1 flex-col justify-between p-3 sm:p-3.5">
        <div>
          <Link to={`/product/${product.id}`}>
            <h3 className="line-clamp-2 text-[13px] font-bold text-ink leading-snug group-hover:text-brand sm:text-sm">
              {product.name}
            </h3>
          </Link>
          <div className="mt-1.5">
            <RatingWidget rating={product.rating} count={product.reviewCount} />
          </div>
          <div className="mt-1.5">
            <ProductPrice
              price={product.price}
              originalPrice={product.originalPrice}
            />
          </div>
        </div>
      </div>
    </article>
  );
};
