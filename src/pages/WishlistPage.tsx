import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ProductGrid } from '../components/common/ProductGrid';
import { EmptyState } from '../components/common/UIPrimitives';
import { useStore } from '../context/StoreContext';
import { DEMO_PRODUCTS } from '../services/storeService';

export const WishlistPage: React.FC = () => {
  const { wishlist } = useStore();
  const navigate = useNavigate();

  useEffect(() => {
    document.title = 'My Wishlist — Hopkid';
  }, []);

  const items = DEMO_PRODUCTS.filter((p) => wishlist.includes(p.id));

  return (
    <div className="mx-auto max-w-[1440px] px-4 py-6 sm:px-6">
      <h1 className="mb-6 text-2xl font-extrabold text-[#171322] sm:text-3xl">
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
        <ProductGrid
          products={items}
          columnsClass="grid-cols-2 md:grid-cols-3 lg:grid-cols-4"
        />
      )}
    </div>
  );
};
