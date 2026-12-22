import React, { useState } from 'react';
import type { StoreProduct } from '@/features/catalog/types';
import { EmptyState } from '@/components/ui/UIPrimitives';
import { fetchStorefrontHome, fetchStoreProductsPaginated } from '@/features/catalog/api';
import { useQuery } from '@/hooks/useQuery';
import { HeroSection } from '@/features/home/components/HeroSection';
import { CategoryShowcase } from '@/features/home/components/CategoryShowcase';
import { ShopTheLookSection } from '@/features/home/components/ShopTheLookSection';
import { PickYourStyleSection } from '@/features/home/components/PickYourStyleSection';
import { ProductRackSection } from '@/features/home/components/ProductRackSection';
import { BrandStoryAndReelsSection } from '@/features/home/components/BrandStoryAndReelsSection';
import { ArrivalsBestsellersReviewsSection } from '@/features/home/components/ArrivalsBestsellersReviewsSection';
import { ProductQuickViewModal } from '@/features/home/components/ProductQuickViewModal';

export const HomePage: React.FC = () => {
  const [quickViewProduct, setQuickViewProduct] = useState<StoreProduct | null>(null);

  const { data, error, loading, reload } = useQuery(async () => {
    const [home, page] = await Promise.all([
      fetchStorefrontHome(),
      fetchStoreProductsPaginated({ limit: 24, sortBy: 'newest' }),
    ]);
    return { ...home, products: page.items };
  }, []);

  const products = data?.products ?? [];
  const featured = data?.featuredProducts.length ? data.featuredProducts : products;

  return (
    <div className="bg-surface">
      <HeroSection />
      <CategoryShowcase />
      <ShopTheLookSection products={featured} />
      <PickYourStyleSection products={featured} onQuickView={setQuickViewProduct} />
      {error ? (
        <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
          <EmptyState
            icon="search"
            title="We couldn't load our products"
            subtitle={error.message}
            actionLabel="Try Again"
            onAction={reload}
          />
        </div>
      ) : loading ? (
        <p role="status" className="py-14 text-center text-sm font-bold text-ink-muted">
          Loading products…
        </p>
      ) : (
        <ProductRackSection products={products} onQuickView={setQuickViewProduct} />
      )}
      <BrandStoryAndReelsSection products={featured} />
      <ArrivalsBestsellersReviewsSection
        newArrivals={data?.newArrivals ?? []}
        bestsellers={data?.bestSellers ?? []}
        onQuickView={setQuickViewProduct}
      />

      <ProductQuickViewModal
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
      />
    </div>
  );
};
