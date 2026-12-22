import React from 'react';
import type { StoreProduct } from '@/features/catalog/types';
import { ProductCard } from './ProductCard';

export const ProductGrid: React.FC<{
  products: StoreProduct[];
  columnsClass?: string;
}> = ({
  products,
  columnsClass = 'grid-cols-2 md:grid-cols-3 lg:grid-cols-4 2xl:grid-cols-5',
}) => (
  <div className={`grid gap-4 sm:gap-5 ${columnsClass}`}>
    {products.map((product) => (
      <ProductCard key={product.id} product={product} />
    ))}
  </div>
);
