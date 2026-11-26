import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { HopkidIcon, type HopkidWebIconName } from '../components/HopkidIcon';
import { CategoryCard } from '../components/common/CategoryCard';
import { ProductGrid } from '../components/common/ProductGrid';
import { DEMO_CATEGORIES, DEMO_PRODUCTS } from '../services/storeService';

const HERO_SLIDES = [
  {
    eyebrow: 'New',
    title: 'Kids Collection',
    badge: 'Up to 40% OFF',
    cta: 'Shop Now',
    to: '/shop',
    image: '/images/hero-kids.jpg',
    bg: 'from-[#EDE0FA] via-[#F4EAFE] to-[#FCE7F3]',
  },
  {
    eyebrow: 'Festive',
    title: 'Party & Celebration',
    badge: 'Flat 30% OFF',
    cta: 'Explore Now',
    to: '/shop?category=girls',
    image: '/images/offers-clothes.jpg',
    bg: 'from-[#F0E5FC] via-[#FCE7F3] to-[#FFF3DF]',
  },
];

const SHORTCUTS: { label: string; to: string; bg: string; icon: HopkidWebIconName }[] = [
  { label: 'Boys', to: '/shop?category=boys', bg: 'bg-[#E8F2FF]', icon: 'boys' },
  { label: 'Girls', to: '/shop?category=girls', bg: 'bg-[#FCE7F3]', icon: 'girls' },
  { label: 'Baby', to: '/shop?category=baby', bg: 'bg-[#F4EAFE]', icon: 'baby' },
  { label: 'Toys', to: '/shop?category=toys', bg: 'bg-[#FFF3DF]', icon: 'toys' },
];

const SERVICES: { label: string; icon: HopkidWebIconName }[] = [
  { label: 'Free Shipping', icon: 'shipping' },
  { label: 'Easy Returns', icon: 'returns' },
  { label: 'Secure Payment', icon: 'shield' },
  { label: 'Genuine Products', icon: 'award' },
];

const AGE_GROUPS = [
  { label: '0–2 Years', sub: 'Baby & Newborn', bg: 'bg-[#F4EAFE]', to: '/shop?age=0–2 Years' },
  { label: '3–4 Years', sub: 'Toddlers', bg: 'bg-[#FCE7F3]', to: '/shop?age=3–4 Years' },
  { label: '5–6 Years', sub: 'Little Kids', bg: 'bg-[#E8F2FF]', to: '/shop?age=5–6 Years' },
  { label: '7–8 Years', sub: 'Juniors', bg: 'bg-[#E7F8EA]', to: '/shop?age=7–8 Years' },
];

const BRANDS = [
  'Hopkid Originals',
  'Little Laugh',
  'Hopkid Celebration',
  'TinyCloud',
  'PlayNest',
];

const REVIEWS = [
  {
    name: 'Priya Sharma',
    city: 'Pune',
    text: 'The Dino Print T-Shirt fabric is super soft and held its color after multiple washes!',
  },
  {
    name: 'Rohan Mehta',
    city: 'Mumbai',
    text: 'Fast delivery and adorable packaging. My daughter loves her blush pink frill dress.',
  },
  {
    name: 'Neha Patel',
    city: 'Ahmedabad',
    text: 'Sizing is accurate and the purple hoodie is so cozy for evening outings.',
  },
];

export const HomePage: React.FC = () => {
  const [slideIdx, setSlideIdx] = useState(0);

  useEffect(() => {
    document.title = 'Hopkid — Kids Fashion, Toys & Daily Essentials';
  }, []);

  const slide = HERO_SLIDES[slideIdx];
  const trending = DEMO_PRODUCTS.filter((p) => p.isTrending).slice(0, 4);
  const newArrivals = DEMO_PRODUCTS.filter((p) => p.isNewArrival).slice(0, 4);
  const bestSellers = DEMO_PRODUCTS.filter((p) => p.isBestSeller).slice(0, 4);

  return (
    <div className="mx-auto max-w-[1440px] space-y-7 px-4 py-4 sm:space-y-10 sm:px-6 sm:py-6">
      {/* Hero Banner matching Reference (Image Left, Copy + Yellow Badge + Shop Now Right) */}
      <section
        className={`relative overflow-hidden rounded-3xl border border-[#E8E5EF] bg-gradient-to-r p-4 sm:p-8 lg:p-10 ${slide.bg}`}
      >
        <div className="grid grid-cols-12 items-center gap-3 sm:gap-8">
          <div className="col-span-5 sm:col-span-5">
            <img
              src={slide.image}
              alt={slide.title}
              className="h-36 w-full rounded-2xl object-cover object-top shadow-xs sm:h-64 lg:h-72"
            />
          </div>

          <div className="col-span-7 flex flex-col items-start space-y-1.5 sm:space-y-3 sm:col-span-7">
            <span className="text-xs font-extrabold text-[#6A0DAD] sm:text-sm">
              {slide.eyebrow}
            </span>
            <h1 className="text-xl font-extrabold leading-tight tracking-tight text-[#171322] sm:text-4xl lg:text-5xl">
              {slide.title}
            </h1>
            <span className="inline-flex rounded-full bg-[#FDE047] px-3 py-1 text-[11px] font-extrabold text-[#171322] sm:text-xs">
              {slide.badge}
            </span>
            <div className="pt-1">
              <Link
                to={slide.to}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#6A0DAD] px-4 py-2 text-xs font-bold text-white shadow-sm hover:bg-[#4B087E] sm:px-6 sm:py-2.5 sm:text-sm"
              >
                {slide.cta}
                <HopkidIcon name="arrowRight" className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-3 flex justify-center gap-1.5 sm:mt-5">
          {HERO_SLIDES.map((s, idx) => (
            <button
              key={s.title}
              type="button"
              aria-label={`Slide ${idx + 1}`}
              onClick={() => setSlideIdx(idx)}
              className={`h-1.5 rounded-full transition-all ${
                idx === slideIdx ? 'w-5 bg-[#6A0DAD]' : 'w-1.5 bg-[#6A0DAD]/25'
              }`}
            />
          ))}
        </div>
      </section>

      {/* 4 Category Shortcuts Row (Boys, Girls, Baby, Toys) */}
      <section className="grid grid-cols-4 gap-2.5 sm:gap-4">
        {SHORTCUTS.map((sc) => (
          <Link
            key={sc.label}
            to={sc.to}
            className="flex flex-col items-center gap-1.5 text-center"
          >
            <div
              className={`flex h-15 w-full items-center justify-center rounded-2xl border border-[#E8E5EF]/70 ${sc.bg} text-[#6A0DAD] transition-transform hover:-translate-y-0.5 sm:h-20`}
            >
              <HopkidIcon name={sc.icon} className="h-7 w-7 sm:h-8 sm:w-8" />
            </div>
            <span className="text-xs font-bold text-[#171322] sm:text-sm">
              {sc.label}
            </span>
          </Link>
        ))}
      </section>

      {/* 4 Service Pills Row */}
      <section className="grid grid-cols-4 gap-2 rounded-2xl border border-[#E8E5EF] bg-white p-3 sm:p-4">
        {SERVICES.map((srv) => (
          <div
            key={srv.label}
            className="flex flex-col items-center gap-1.5 text-center sm:flex-row sm:justify-center sm:gap-2.5 sm:text-left"
          >
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#F4EAFE] text-[#6A0DAD]">
              <HopkidIcon name={srv.icon} className="h-4 w-4" />
            </div>
            <span className="text-[10.5px] font-bold text-[#171322] leading-tight sm:text-xs">
              {srv.label}
            </span>
          </div>
        ))}
      </section>

      {/* Trending Now */}
      <section>
        <div className="mb-3.5 flex items-center justify-between">
          <h2 className="text-lg font-extrabold text-[#171322] sm:text-2xl">
            Trending Now
          </h2>
          <Link
            to="/shop"
            className="text-xs font-bold text-[#6A0DAD] hover:underline sm:text-sm"
          >
            View All
          </Link>
        </div>
        <ProductGrid
          products={trending}
          columnsClass="grid-cols-2 md:grid-cols-3 lg:grid-cols-4"
        />
      </section>

      {/* Full Categories (Desktop / Scroll) */}
      <section>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-extrabold text-[#171322] sm:text-2xl">
            All Categories
          </h2>
          <Link
            to="/categories"
            className="text-xs font-bold text-[#6A0DAD] hover:underline sm:text-sm"
          >
            See All
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-8">
          {DEMO_CATEGORIES.map((cat) => (
            <CategoryCard key={cat.id} category={cat} />
          ))}
        </div>
      </section>

      {/* New Arrivals */}
      <section>
        <div className="mb-3.5 flex items-center justify-between">
          <h2 className="text-lg font-extrabold text-[#171322] sm:text-2xl">
            New Arrivals
          </h2>
          <Link
            to="/shop?tag=new"
            className="text-xs font-bold text-[#6A0DAD] hover:underline sm:text-sm"
          >
            View All
          </Link>
        </div>
        <ProductGrid
          products={newArrivals}
          columnsClass="grid-cols-2 md:grid-cols-3 lg:grid-cols-4"
        />
      </section>

      {/* Shop by Age */}
      <section>
        <h2 className="mb-3.5 text-lg font-extrabold text-[#171322] sm:text-2xl">
          Shop by Age
        </h2>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {AGE_GROUPS.map((age) => (
            <Link
              key={age.label}
              to={age.to}
              className={`rounded-2xl border border-[#E8E5EF] p-4 transition-transform hover:-translate-y-0.5 sm:p-5 ${age.bg}`}
            >
              <p className="text-base font-extrabold text-[#6A0DAD] sm:text-lg">
                {age.label}
              </p>
              <p className="mt-0.5 text-xs font-bold text-[#171322]">{age.sub}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* Best Sellers */}
      <section>
        <div className="mb-3.5 flex items-center justify-between">
          <h2 className="text-lg font-extrabold text-[#171322] sm:text-2xl">
            Best Sellers
          </h2>
          <Link
            to="/shop"
            className="text-xs font-bold text-[#6A0DAD] hover:underline sm:text-sm"
          >
            See More
          </Link>
        </div>
        <ProductGrid
          products={bestSellers}
          columnsClass="grid-cols-2 md:grid-cols-3 lg:grid-cols-4"
        />
      </section>

      {/* Featured Brands */}
      <section>
        <h2 className="mb-3.5 text-lg font-extrabold text-[#171322] sm:text-2xl">
          Featured Brands
        </h2>
        <div className="flex flex-wrap gap-2.5">
          {BRANDS.map((brand) => (
            <Link
              key={brand}
              to={`/shop?brand=${encodeURIComponent(brand)}`}
              className="rounded-2xl border border-[#E8E5EF] bg-white px-4 py-2.5 text-xs font-extrabold text-[#171322] shadow-2xs hover:border-[#6A0DAD] hover:text-[#6A0DAD] sm:text-sm"
            >
              {brand}
            </Link>
          ))}
        </div>
      </section>

      {/* Parent Testimonials */}
      <section>
        <h2 className="mb-3.5 text-lg font-extrabold text-[#171322] sm:text-2xl">
          Loved by Parents
        </h2>
        <div className="grid gap-4 md:grid-cols-3">
          {REVIEWS.map((r) => (
            <div
              key={r.name}
              className="rounded-2xl border border-[#E8E5EF] bg-white p-5 shadow-2xs"
            >
              <div className="flex gap-1 text-[#F59E0B]">
                {[1, 2, 3, 4, 5].map((i) => (
                  <HopkidIcon key={i} name="star" className="h-4 w-4" />
                ))}
              </div>
              <p className="mt-3 text-sm text-[#171322] leading-relaxed">
                &ldquo;{r.text}&rdquo;
              </p>
              <p className="mt-3 text-xs font-bold text-[#6A0DAD]">
                {r.name} • {r.city}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
