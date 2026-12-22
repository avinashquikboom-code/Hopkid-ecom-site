import { describe, expect, it } from 'vitest';
import { findVariantId, mapCategory, mapProduct } from './mappers';
import { categorySchema, productSchema } from './schemas';

const raw = {
  id: 12,
  name: 'Dino Tee',
  basePrice: '419.00',
  mrp: '599.00',
  brand: null,
  category: { id: 3, name: 'Boys', slug: 'boys' },
  variants: [
    { id: 1, sku: 'A', size: '3-4 Y', color: 'Mint', sellingPrice: '419', mrp: '599' },
    { id: 2, sku: 'B', size: '3-4 Y', color: 'Blue', sellingPrice: '419', mrp: '599' },
  ],
};

describe('mapProduct', () => {
  const product = mapProduct(productSchema.parse(raw));

  it('turns database ids and decimals into app values', () => {
    expect(product).toMatchObject({ id: '12', price: 419, discountLabel: '30% OFF' });
  });

  it('does not make up a rating or a material', () => {
    expect(product).toMatchObject({ rating: 0, reviewCount: 0, material: '' });
  });

  it('picks the variant by color as well as size', () => {
    expect(findVariantId(product, '3-4 Y', 'Blue')).toBe('2');
  });
});

it('gives a category without a known slug a neutral icon', () => {
  const category = mapCategory(categorySchema.parse({ id: 1, name: 'Books', slug: 'books' }));
  expect(category.icon).toBe('category');
});
