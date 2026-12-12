import React, { useState } from 'react';
import type { StoreProduct } from '../types/store';
import { HeroSection } from '../components/home/HeroSection';
import { CategoryShowcase } from '../components/home/CategoryShowcase';
import { ShopTheLookSection } from '../components/home/ShopTheLookSection';
import { PickYourStyleSection } from '../components/home/PickYourStyleSection';
import { ProductRackSection } from '../components/home/ProductRackSection';
import { BrandStoryAndReelsSection } from '../components/home/BrandStoryAndReelsSection';
import { ArrivalsBestsellersReviewsSection } from '../components/home/ArrivalsBestsellersReviewsSection';
import { ProductQuickViewModal } from '../components/home/ProductQuickViewModal';

export const HomePage: React.FC = () => {
  const [quickViewProduct, setQuickViewProduct] = useState<StoreProduct | null>(null);

  return (
    <div className="bg-[#F7F7F7]">
      <HeroSection />
      <CategoryShowcase />
      <ShopTheLookSection />
      <PickYourStyleSection onQuickView={setQuickViewProduct} />
      <ProductRackSection onQuickView={setQuickViewProduct} />
      <BrandStoryAndReelsSection />
      <ArrivalsBestsellersReviewsSection onQuickView={setQuickViewProduct} />

      <ProductQuickViewModal
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
      />
    </div>
  );
};
