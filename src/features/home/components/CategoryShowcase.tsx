import React from 'react';
import { Link } from 'react-router-dom';
import { HopkidIcon } from '@/components/ui/HopkidIcon';
import { ScrollReveal } from '@/components/ui/ScrollReveal';
import { CategoryCard } from '@/features/catalog/components/CategoryCard';
import { fetchStoreCategories } from '@/features/catalog/api';
import { useQuery } from '@/hooks/useQuery';

const EDITORIAL_CATEGORIES = [
  {
    title: 'Boys Collection',
    description: 'Play-ready tees, crisp shirts & denim built for non-stop adventures.',
    image: '/images/dino-tshirt.jpg',
    to: '/shop?category=boys',
    accent: 'bg-mint text-brand-dark',
  },
  {
    title: 'Girls Collection',
    description: 'Twirl-worthy dresses, soft co-ords & dreamy pastel silhouettes.',
    image: '/images/frill-dress.jpg',
    to: '/shop?category=girls',
    accent: 'bg-[#FFE4D4] text-berry',
  },
  {
    title: 'Baby Collection',
    description: 'Cloud-soft organic cotton rompers & gentle newborn essentials.',
    image: '/images/purple-hoodie.jpg',
    to: '/shop?category=baby',
    accent: 'bg-[#CECAF5] text-ink',
  },
  {
    title: 'Party Wear',
    description: 'Sparkling celebration outfits for birthdays & milestone moments.',
    image: '/images/frill-dress.jpg',
    to: '/shop?category=girls',
    accent: 'bg-[#F1F3CD] text-ink',
  },
  {
    title: 'Ethnic Wear',
    description: 'Festive kurtas, lehengas & heritage weaves with kid-friendly comfort.',
    image: '/images/offers-clothes.jpg',
    to: '/shop?category=ethnic',
    accent: 'bg-mint text-brand-dark',
  },
  {
    title: 'Everyday Essentials',
    description: 'Breathable bio-washed staples for school, park & cozy weekends.',
    image: '/images/hero-kids.jpg',
    to: '/shop',
    accent: 'bg-[#FFE4D4] text-ink',
  },
];

export const CategoryShowcase: React.FC = () => {
  const { data: liveCategories } = useQuery(fetchStoreCategories, []);

  return (
    <section className="mx-auto max-w-[1440px] px-4 py-12 sm:px-6 lg:py-16">
      {liveCategories && liveCategories.length > 0 && (
        <div className="mb-12">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-widest text-brand">
                Browse Store
              </span>
              <h2 className="mt-1.5 text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">
                Shop by Category
              </h2>
            </div>
            <Link
              to="/categories"
              className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-brand-dark hover:text-brand"
            >
              View All Categories
              <HopkidIcon name="arrowRight" className="h-4 w-4" />
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 lg:grid-cols-5">
            {liveCategories.map((category) => (
              <CategoryCard key={category.id} category={category} />
            ))}
          </div>
        </div>
      )}

      <ScrollReveal animation="fade-up">
      <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
        <div>
          <span className="text-xs font-extrabold uppercase tracking-widest text-brand">
            The Hopkid Collection
          </span>
          <h2 className="mt-1.5 text-2xl font-extrabold tracking-tight text-ink sm:text-4xl">
            Little Looks. Endless Possibilities.
          </h2>
        </div>
        <Link
          to="/categories"
          className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-brand-dark hover:text-brand"
        >
          View All Categories
          <HopkidIcon name="arrowRight" className="h-4 w-4" />
        </Link>
      </div>
    </ScrollReveal>

    <ScrollReveal animation="fade-up" staggerChildren={0.1} className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {EDITORIAL_CATEGORIES.map((cat) => (
        <Link
          key={cat.title}
          to={cat.to}
          className="group relative overflow-hidden rounded-3xl border border-line bg-white shadow-xs transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl"
        >
          <div className="relative h-72 overflow-hidden sm:h-80">
            <img
              src={cat.image}
              alt={cat.title}
              className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
            />
            <div
              className="absolute inset-0"
              style={{
                background: 'linear-gradient(180deg, rgba(36,36,36,0.05) 35%, rgba(36,36,36,0.78) 100%)',
              }}
            />
            <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
              <span className={`inline-block rounded-full px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider ${cat.accent}`}>
                Curated Edit
              </span>
              <h3 className="mt-2.5 text-xl font-extrabold">{cat.title}</h3>
              <p className="mt-1 text-xs font-medium text-white/85 line-clamp-2">{cat.description}</p>
              <span className="mt-3 inline-flex items-center gap-1.5 text-xs font-extrabold text-sunshine">
                Explore Collection
                <HopkidIcon name="arrowRight" className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
              </span>
            </div>
          </div>
        </Link>
      ))}
    </ScrollReveal>
    </section>
  );
};
