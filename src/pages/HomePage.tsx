import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { HopkidIcon } from '../components/HopkidIcon';
import { CategoryCard } from '../components/common/CategoryCard';
import { ProductGrid } from '../components/common/ProductGrid';
import { DEMO_CATEGORIES, DEMO_PRODUCTS } from '../services/storeService';

const HERO_SLIDES = [
  {
    badge: 'New Collection • Up to 40% OFF',
    title: 'Every Moment is a Celebration',
    subtitle: 'Discover colorful styles for your little ones.',
    cta: 'Shop Now',
    to: '/shop',
    image: '/images/hero-kids.jpg',
    bg: 'from-[#F4EAFE] via-[#F7ECFF] to-[#FCE7F3]',
  },
  {
    badge: 'Festive & Party Edit',
    title: 'Trendy Looks for Little Stars',
    subtitle: 'Soft breathable cotton, playful prints, and party dresses.',
    cta: 'Explore Girls & Boys',
    to: '/shop?category=girls',
    image: '/images/offers-clothes.jpg',
    bg: 'from-[#F0E5FC] via-[#FCE7F3] to-[#FFF3DF]',
  },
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
    <div className="mx-auto max-w-[1440px] space-y-12 px-4 py-6 sm:px-6">
      {/* Hero Banner Slider */}
      <section
        className={`relative overflow-hidden rounded-3xl border border-[#E8E5EF] bg-gradient-to-r p-6 sm:p-10 lg:p-12 ${slide.bg}`}
      >
        <div className="grid items-center gap-8 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-7">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/90 px-4 py-1.5 text-xs font-extrabold text-[#6A0DAD] shadow-2xs">
              <HopkidIcon name="crown" className="h-4 w-4" />
              {slide.badge}
            </span>
            <h1 className="text-3xl font-extrabold tracking-tight text-[#171322] sm:text-5xl">
              {slide.title}
            </h1>
            <p className="max-w-xl text-sm font-medium text-[#6B7280] sm:text-base">
              {slide.subtitle}
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                to={slide.to}
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#6A0DAD] to-[#4B087E] px-6 py-3 text-sm font-bold text-white shadow-md hover:opacity-95"
              >
                {slide.cta}
                <HopkidIcon name="arrowRight" className="h-4 w-4" />
              </Link>
              <Link
                to="/offers"
                className="inline-flex items-center gap-2 rounded-xl border border-[#6A0DAD] bg-white/80 px-5 py-3 text-sm font-bold text-[#6A0DAD] hover:bg-white"
              >
                View Offers
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <img
              src={slide.image}
              alt={slide.title}
              className="h-64 w-full rounded-2xl object-cover object-top shadow-md sm:h-80"
            />
          </div>
        </div>

        <div className="mt-6 flex justify-center gap-2">
          {HERO_SLIDES.map((s, idx) => (
            <button
              key={s.title}
              type="button"
              aria-label={`Slide ${idx + 1}`}
              onClick={() => setSlideIdx(idx)}
              className={`h-2 rounded-full transition-all ${
                idx === slideIdx ? 'w-7 bg-[#6A0DAD]' : 'w-2 bg-[#6A0DAD]/25'
              }`}
            />
          ))}
        </div>
      </section>

      {/* Categories */}
      <section>
        <div className="mb-5 flex items-center justify-between">
          <h2 className="text-xl font-extrabold text-[#171322] sm:text-2xl">
            Shop by Category
          </h2>
          <Link
            to="/shop"
            className="text-xs font-bold text-[#6A0DAD] hover:underline sm:text-sm"
          >
            View All
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-4 lg:grid-cols-8">
          {DEMO_CATEGORIES.map((cat) => (
            <CategoryCard key={cat.id} category={cat} />
          ))}
        </div>
      </section>

      {/* Trending Products */}
      <section>
        <div className="mb-5 flex items-center justify-between">
          <h2 className="text-xl font-extrabold text-[#171322] sm:text-2xl">
            Trending Now
          </h2>
          <Link
            to="/shop"
            className="text-xs font-bold text-[#6A0DAD] hover:underline sm:text-sm"
          >
            Shop All
          </Link>
        </div>
        <ProductGrid
          products={trending}
          columnsClass="grid-cols-2 md:grid-cols-3 lg:grid-cols-4"
        />
      </section>

      {/* Promotional Banners */}
      <section className="grid gap-5 md:grid-cols-2">
        <div className="flex items-center justify-between gap-4 rounded-3xl border border-[#E8E5EF] bg-[#F4EAFE] p-6">
          <div>
            <span className="rounded-full bg-white px-3 py-1 text-[11px] font-extrabold text-[#6A0DAD]">
              SEASONAL OFFER
            </span>
            <h3 className="mt-3 text-xl font-extrabold text-[#171322]">
              Flat 20% OFF Above ₹1,999
            </h3>
            <p className="mt-1 text-xs font-medium text-[#6B7280]">
              Use code <span className="font-extrabold text-[#6A0DAD]">HOPKID20</span> at checkout.
            </p>
            <Link
              to="/offers"
              className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-[#6A0DAD] hover:underline"
            >
              Claim Coupon <HopkidIcon name="arrowRight" className="h-3.5 w-3.5" />
            </Link>
          </div>
          <img
            src="/images/offers-clothes.jpg"
            alt="Seasonal offer kids clothing"
            className="h-28 w-28 shrink-0 rounded-2xl object-cover shadow-xs"
          />
        </div>

        <div className="flex items-center justify-between gap-4 rounded-3xl border border-[#E8E5EF] bg-[#FCE7F3] p-6">
          <div>
            <span className="rounded-full bg-white px-3 py-1 text-[11px] font-extrabold text-[#DB2777]">
              NEW COLLECTION
            </span>
            <h3 className="mt-3 text-xl font-extrabold text-[#171322]">
              Playful Everyday Styles
            </h3>
            <p className="mt-1 text-xs font-medium text-[#6B7280]">
              100% combed cotton tees, hoodies & party dresses.
            </p>
            <Link
              to="/shop?tag=new"
              className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-[#6A0DAD] hover:underline"
            >
              Explore Now <HopkidIcon name="arrowRight" className="h-3.5 w-3.5" />
            </Link>
          </div>
          <img
            src="/images/frill-dress.jpg"
            alt="Girls frill party dress"
            className="h-28 w-28 shrink-0 rounded-2xl object-cover shadow-xs"
          />
        </div>
      </section>

      {/* New Arrivals */}
      <section>
        <div className="mb-5 flex items-center justify-between">
          <h2 className="text-xl font-extrabold text-[#171322] sm:text-2xl">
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
        <h2 className="mb-5 text-xl font-extrabold text-[#171322] sm:text-2xl">
          Shop by Age
        </h2>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          {AGE_GROUPS.map((age) => (
            <Link
              key={age.label}
              to={age.to}
              className={`rounded-2xl border border-[#E8E5EF] p-5 transition-transform hover:-translate-y-0.5 ${age.bg}`}
            >
              <p className="text-lg font-extrabold text-[#6A0DAD]">{age.label}</p>
              <p className="mt-1 text-xs font-bold text-[#171322]">{age.sub}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* Best Sellers */}
      <section>
        <div className="mb-5 flex items-center justify-between">
          <h2 className="text-xl font-extrabold text-[#171322] sm:text-2xl">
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
        <h2 className="mb-5 text-xl font-extrabold text-[#171322] sm:text-2xl">
          Featured Brands
        </h2>
        <div className="flex flex-wrap gap-3">
          {BRANDS.map((brand) => (
            <Link
              key={brand}
              to={`/shop?brand=${encodeURIComponent(brand)}`}
              className="rounded-2xl border border-[#E8E5EF] bg-white px-5 py-3 text-sm font-extrabold text-[#171322] shadow-2xs hover:border-[#6A0DAD] hover:text-[#6A0DAD]"
            >
              {brand}
            </Link>
          ))}
        </div>
      </section>

      {/* Parent Testimonials */}
      <section>
        <h2 className="mb-5 text-xl font-extrabold text-[#171322] sm:text-2xl">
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
