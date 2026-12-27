import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { HopkidIcon } from '@/components/ui/HopkidIcon';
import { ProductGrid } from '@/features/catalog/components/ProductGrid';
import {
  ColorSelector,
  QuantitySelector,
  SizeSelector,
} from '@/components/ui/Selectors';
import {
  DiscountBadge,
  PrimaryButton,
  ProductPrice,
  RatingWidget,
  SecondaryButton,
  EmptyState,
  WishlistButton,
} from '@/components/ui/UIPrimitives';
import { useStore } from '@/store/StoreContext';
import { useQuery } from '@/hooks/useQuery';
import { fetchProductSizeGuide, fetchStoreProductBySlug } from '@/features/catalog/api';
import { SizeGuideContent, SizeGuideModal } from '@/features/catalog/components/SizeGuideModal';
import type { StoreProduct } from '@/features/catalog/types';

export const ProductDetailsPage: React.FC = () => {
  const { id = '' } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { data, error } = useQuery(() => fetchStoreProductBySlug(id), [id]);

  if (error) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
        <EmptyState
          icon="search"
          title="We couldn't open this product"
          subtitle="It may no longer be available. Please try again or browse the shop."
          actionLabel="Explore Shop"
          onAction={() => navigate('/shop')}
        />
      </div>
    );
  }
  if (!data) {
    return (
      <p role="status" className="py-20 text-center text-sm font-bold text-ink-muted">
        Loading product…
      </p>
    );
  }
  return (
    <ProductDetails key={data.product.id} product={data.product} related={data.relatedProducts} />
  );
};

const ProductDetails: React.FC<{ product: StoreProduct; related: StoreProduct[] }> = ({
  product,
  related,
}) => {
  const navigate = useNavigate();
  const {
    addToCart,
    wishlist,
    toggleWishlist,
    recentlyViewed,
    markViewed,
  } = useStore();

  const [activeImage, setActiveImage] = useState(0);
  const [zoomed, setZoomed] = useState(false);
  const [selectedSize, setSelectedSize] = useState(product.sizes[0]);
  const [selectedColor, setSelectedColor] = useState(
    product.colors[0]?.name ?? 'Default'
  );
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<'details' | 'size' | 'shipping'>(
    'details'
  );

  useEffect(() => {
    setActiveImage(0);
    setSelectedSize(product.sizes[0]);
    setSelectedColor(product.colors[0]?.name ?? 'Default');
    setQuantity(1);
    markViewed(product.id);
    document.title = `${product.name} — Hopkid`;
  }, [product.id]);

  const isWishlisted = wishlist.includes(product.id);
  const recentItems = related.filter(
    (p) => recentlyViewed.includes(p.id) && p.id !== product.id
  ).slice(0, 4);

  const { data: sizeGuide, loading: sizeGuideLoading } = useQuery(
    () => fetchProductSizeGuide(product.id),
    [product.id]
  );
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false);

  return (
    <div className="mx-auto max-w-[1440px] space-y-12 px-4 py-6 pb-24 sm:px-6 lg:pb-10">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-xs font-semibold text-ink-muted">
        <Link to="/" className="hover:text-brand">Home</Link>
        <HopkidIcon name="chevronRight" className="h-3.5 w-3.5" />
        <Link to={`/shop?category=${product.category}`} className="capitalize hover:text-brand">
          {product.category}
        </Link>
        <HopkidIcon name="chevronRight" className="h-3.5 w-3.5" />
        <span className="truncate text-ink">{product.name}</span>
      </nav>

      {/* Main Two-Column Product Section */}
      <div className="grid gap-8 lg:grid-cols-12">
        {/* Gallery */}
        <div className="space-y-3 lg:col-span-6">
          <div className="relative overflow-hidden rounded-3xl border border-line bg-mint">
            <img
              src={product.images[activeImage]}
              alt={product.name}
              onClick={() => setZoomed((z) => !z)}
              className={`aspect-square w-full cursor-zoom-in object-cover transition-transform duration-300 ${
                zoomed ? 'scale-125' : 'scale-100'
              }`}
            />
            <button
              type="button"
              onClick={() => setZoomed((z) => !z)}
              aria-label="Toggle image zoom"
              className="absolute right-4 bottom-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-brand shadow-sm"
            >
              <HopkidIcon name="zoomIn" className="h-5 w-5" />
            </button>
          </div>
          <div className="flex gap-3">
            {product.images.map((img, idx) => (
              <button
                key={`${img}-${idx}`}
                type="button"
                onClick={() => setActiveImage(idx)}
                className={`h-20 w-20 overflow-hidden rounded-2xl border-2 ${
                  idx === activeImage
                    ? 'border-brand'
                    : 'border-line opacity-75'
                }`}
              >
                <img
                  src={img}
                  alt={`${product.name} ${idx + 1}`}
                  className="h-full w-full object-cover"
                />
              </button>
            ))}
          </div>
        </div>

        {/* Product Info */}
        <div className="space-y-5 lg:col-span-6">
          <div className="flex items-center justify-between gap-3">
            <span className="rounded-full bg-mint px-3 py-1 text-xs font-extrabold text-brand">
              {product.brand}
            </span>
            <WishlistButton
              active={isWishlisted}
              onClick={() => toggleWishlist(product.id)}
            />
          </div>

          <h1 className="text-2xl font-extrabold text-ink sm:text-3xl">
            {product.name}
          </h1>

          <div className="flex flex-wrap items-center gap-3">
            <RatingWidget rating={product.rating} count={product.reviewCount} />
            {product.discountLabel && <DiscountBadge label={product.discountLabel} />}
            <span className="text-xs font-bold text-[#22C55E]">
              {product.inStock ? 'In Stock' : 'Out of Stock'}
            </span>
            <span className="text-xs text-ink-muted">SKU: {product.sku}</span>
          </div>

          <ProductPrice
            price={product.price}
            originalPrice={product.originalPrice}
            size="lg"
          />

          <div>
            <div className="mb-2 flex items-center justify-between gap-2">
              <p className="text-xs font-extrabold uppercase text-ink-muted">
                Select Size
              </p>
              {sizeGuide && (
                <button
                  type="button"
                  onClick={() => setSizeGuideOpen(true)}
                  className="inline-flex cursor-pointer items-center gap-1 text-xs font-extrabold text-brand underline underline-offset-4 hover:text-brand-dark"
                >
                  Size Guide
                </button>
              )}
            </div>
            <SizeSelector
              sizes={product.sizes}
              selected={selectedSize}
              onSelect={setSelectedSize}
            />
          </div>

          <div>
            <p className="mb-2 text-xs font-extrabold uppercase text-ink-muted">
              Select Color
            </p>
            <ColorSelector
              colors={product.colors}
              selected={selectedColor}
              onSelect={setSelectedColor}
            />
          </div>

          <div className="flex items-center gap-4">
            <span className="text-xs font-extrabold uppercase text-ink-muted">
              Quantity
            </span>
            <QuantitySelector
              quantity={quantity}
              onDecrement={() => setQuantity((q) => Math.max(1, q - 1))}
              onIncrement={() => setQuantity((q) => q + 1)}
            />
          </div>

          <div className="hidden gap-3 pt-2 sm:flex">
            <SecondaryButton
              icon="cart"
              disabled={!product.inStock}
              className="flex-1"
              onClick={() => addToCart(product, selectedSize, selectedColor, quantity)}
            >
              Add to Cart
            </SecondaryButton>
            <PrimaryButton
              disabled={!product.inStock}
              className="flex-1"
              onClick={() => {
                addToCart(product, selectedSize, selectedColor, quantity);
                navigate('/checkout');
              }}
            >
              Buy Now
            </PrimaryButton>
          </div>

          {/* Info Tabs */}
          <div className="rounded-2xl border border-line bg-white p-5">
            <div className="flex gap-4 border-b border-line pb-3 text-xs font-extrabold">
              {[
                { key: 'details' as const, label: 'Description & Material' },
                { key: 'size' as const, label: 'Size Chart' },
                { key: 'shipping' as const, label: 'Shipping & Returns' },
              ].map((t) => (
                <button
                  key={t.key}
                  type="button"
                  onClick={() => setActiveTab(t.key)}
                  className={
                    activeTab === t.key
                      ? 'text-brand underline underline-offset-8'
                      : 'text-ink-muted'
                  }
                >
                  {t.label}
                </button>
              ))}
            </div>
            <div className="pt-4 text-sm text-ink-muted">
              {activeTab === 'details' && (
                <div className="space-y-3">
                  <p>{product.description}</p>
                  {product.material && (
                    <p className="font-bold text-ink">Material: {product.material}</p>
                  )}
                  <ul className="list-disc space-y-1 pl-5">
                    {product.features.map((f) => (
                      <li key={f}>{f}</li>
                    ))}
                  </ul>
                </div>
              )}
              {activeTab === 'size' && (
                sizeGuideLoading ? (
                  <p className="py-4 text-xs text-ink-muted">Loading size guide…</p>
                ) : sizeGuide ? (
                  <SizeGuideContent guide={sizeGuide} />
                ) : (
                  <p className="py-4 text-xs text-ink-muted">
                    No size guide is configured for this product yet.
                  </p>
                )
              )}
              {activeTab === 'shipping' && (
                <p>
                  Free standard shipping on orders above ₹999 (3–5 business days). Easy 7-day returns & size exchanges.
                </p>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Related Products */}
      {related.length > 0 && <section>
        <h2 className="mb-5 text-xl font-extrabold text-ink">
          Related Products
        </h2>
        <ProductGrid
          products={related}
          columnsClass="grid-cols-2 md:grid-cols-4"
        />
      </section>}

      {recentItems.length > 0 && (
        <section>
          <h2 className="mb-5 text-xl font-extrabold text-ink">
            Recently Viewed
          </h2>
          <ProductGrid
            products={recentItems}
            columnsClass="grid-cols-2 md:grid-cols-4"
          />
        </section>
      )}

      <SizeGuideModal
        open={sizeGuideOpen}
        onClose={() => setSizeGuideOpen(false)}
        guide={sizeGuide ?? null}
        loading={sizeGuideLoading}
      />

      {/* Mobile Sticky Bottom CTA matching Reference */}
      <div className="fixed right-0 bottom-16 left-0 z-30 flex flex-col gap-2 border-t border-line bg-white px-4 py-2.5 sm:hidden">
        <PrimaryButton
          icon="cart"
          disabled={!product.inStock}
          className="w-full py-2.5"
          onClick={() => addToCart(product, selectedSize, selectedColor, quantity)}
        >
          Add to Cart
        </PrimaryButton>
        <SecondaryButton
          disabled={!product.inStock}
          className="w-full py-2"
          onClick={() => {
            addToCart(product, selectedSize, selectedColor, quantity);
            navigate('/checkout');
          }}
        >
          Buy Now
        </SecondaryButton>
      </div>
    </div>
  );
};
