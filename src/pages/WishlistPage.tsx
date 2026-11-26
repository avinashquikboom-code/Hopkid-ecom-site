import React, { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { HopkidIcon } from '../components/HopkidIcon';
import { EmptyState, ProductPrice } from '../components/common/UIPrimitives';
import { useStore } from '../context/StoreContext';
import { DEMO_PRODUCTS } from '../services/storeService';

export const WishlistPage: React.FC = () => {
  const { wishlist, toggleWishlist, addToCart } = useStore();
  const navigate = useNavigate();

  useEffect(() => {
    document.title = 'My Wishlist — Hopkid';
  }, []);

  const items = DEMO_PRODUCTS.filter((p) => wishlist.includes(p.id));

  return (
    <div className="mx-auto max-w-4xl px-4 py-6 sm:px-6">
      <h1 className="mb-5 text-xl font-extrabold text-[#171322] sm:text-2xl">
        My Wishlist ({items.length})
      </h1>

      {items.length === 0 ? (
        <EmptyState
          icon="heart"
          title="Your wishlist is empty"
          subtitle="Save your favorite kids fashion & toys to revisit anytime."
          actionLabel="Discover Styles"
          onAction={() => navigate('/shop')}
        />
      ) : (
        <div className="space-y-3.5">
          {items.map((product) => (
            <div
              key={product.id}
              className="flex items-center gap-3.5 rounded-2xl border border-[#E8E5EF] bg-white p-3.5 shadow-2xs"
            >
              <Link to={`/product/${product.id}`} className="shrink-0">
                <img
                  src={product.images[0]}
                  alt={product.name}
                  className="h-22 w-22 rounded-xl bg-[#F4EAFE] object-cover"
                />
              </Link>

              <div className="flex flex-1 flex-col justify-between min-w-0">
                <div className="flex items-start justify-between gap-2">
                  <Link
                    to={`/product/${product.id}`}
                    className="truncate text-sm font-bold text-[#171322] hover:text-[#6A0DAD]"
                  >
                    {product.name}
                  </Link>
                  <button
                    type="button"
                    onClick={() => toggleWishlist(product.id)}
                    aria-label="Remove from wishlist"
                    className="shrink-0 text-[#EF4444]"
                  >
                    <HopkidIcon name="heart" active className="h-5 w-5" />
                  </button>
                </div>

                <div className="mt-1">
                  <ProductPrice
                    price={product.price}
                    originalPrice={product.originalPrice}
                  />
                </div>

                <div className="mt-2.5 flex justify-end">
                  <button
                    type="button"
                    onClick={() => {
                      addToCart(product);
                      navigate('/cart');
                    }}
                    className="rounded-xl border border-[#6A0DAD] bg-[#F4EAFE]/60 px-4 py-1.5 text-xs font-bold text-[#6A0DAD] hover:bg-[#6A0DAD] hover:text-white"
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
