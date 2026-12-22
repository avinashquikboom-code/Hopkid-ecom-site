import React, { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { HopkidIcon } from '@/components/ui/HopkidIcon';
import { EmptyState, ProductPrice } from '@/components/ui/UIPrimitives';
import { useStore } from '@/store/StoreContext';
import { fetchStoreProductsByIds } from '@/features/catalog/api';
import { useQuery } from '@/hooks/useQuery';

export const WishlistPage: React.FC = () => {
  const { wishlist, toggleWishlist, addToCart } = useStore();
  const navigate = useNavigate();

  useEffect(() => {
    document.title = 'My Wishlist — Hopkid';
  }, []);

  const { data, loading } = useQuery(() => fetchStoreProductsByIds(wishlist), [wishlist.join()]);
  // Filtering here makes a removed item disappear before the reload finishes.
  const items = (data ?? []).filter((p) => wishlist.includes(p.id));

  return (
    <div className="mx-auto max-w-4xl px-4 py-6 sm:px-6">
      <h1 className="mb-5 text-xl font-extrabold text-ink sm:text-2xl">
        My Wishlist ({items.length})
      </h1>

      {loading && items.length === 0 ? (
        <p role="status" className="py-12 text-center text-sm font-bold text-ink-muted">
          Loading your wishlist…
        </p>
      ) : items.length === 0 ? (
        <EmptyState
          icon="heart"
          title="No favourites yet!"
          subtitle="Save your favorite kids fashion & toys to revisit anytime."
          actionLabel="Explore Products"
          onAction={() => navigate('/shop')}
        />
      ) : (
        <div className="space-y-3.5">
          {items.map((product) => (
            <div
              key={product.id}
              className="flex items-center gap-3.5 rounded-2xl border border-line bg-white p-3.5 shadow-2xs"
            >
              <Link to={`/product/${product.id}`} className="shrink-0">
                <img
                  src={product.images[0]}
                  alt={product.name}
                  className="h-22 w-22 rounded-xl bg-mint object-cover"
                />
              </Link>

              <div className="flex flex-1 flex-col justify-between min-w-0">
                <div className="flex items-start justify-between gap-2">
                  <Link
                    to={`/product/${product.id}`}
                    className="truncate text-sm font-bold text-ink hover:text-brand"
                  >
                    {product.name}
                  </Link>
                  <button
                    type="button"
                    onClick={() => toggleWishlist(product.id)}
                    aria-label="Remove from wishlist"
                    className="shrink-0 text-[#DB1215]"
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
                    className="rounded-xl border border-brand bg-mint/60 px-4 py-1.5 text-xs font-bold text-brand hover:bg-brand hover:text-white"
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
