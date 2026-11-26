import React from 'react';
import { Link } from 'react-router-dom';
import { useStore } from '../../context/StoreContext';
import type { StoreProduct } from '../../types/store';
import {
  AddToCartButton,
  DiscountBadge,
  ProductPrice,
  RatingWidget,
  WishlistButton,
} from './UIPrimitives';

export const ProductCard: React.FC<{ product: StoreProduct }> = ({ product }) => {
  const { wishlist, toggleWishlist, addToCart } = useStore();
  const isFav = wishlist.includes(product.id);

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-[#E8E5EF] bg-white shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md">
      <Link
        to={`/product/${product.id}`}
        className="relative aspect-square overflow-hidden bg-[#F4EAFE]"
      >
        <img
          src={product.images[0]}
          alt={product.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
        <div className="absolute top-3 left-3">
          <DiscountBadge label={product.discountLabel} />
        </div>
        <div className="absolute top-3 right-3">
          <WishlistButton
            active={isFav}
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              toggleWishlist(product.id);
            }}
          />
        </div>
      </Link>

      <div className="flex flex-1 flex-col justify-between p-4">
        <div>
          <div className="flex items-center justify-between gap-2">
            <span className="text-[11px] font-bold uppercase tracking-wide text-[#8B35D1]">
              {product.brand}
            </span>
            <RatingWidget rating={product.rating} />
          </div>
          <Link to={`/product/${product.id}`}>
            <h3 className="mt-1 line-clamp-2 text-[14.5px] font-bold text-[#171322] group-hover:text-[#6A0DAD]">
              {product.name}
            </h3>
          </Link>
          <div className="mt-2">
            <ProductPrice
              price={product.price}
              originalPrice={product.originalPrice}
            />
          </div>
        </div>

        <div className="mt-4">
          <AddToCartButton onClick={() => addToCart(product)} />
        </div>
      </div>
    </article>
  );
};
