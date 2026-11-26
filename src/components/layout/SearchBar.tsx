import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useStore } from '../../context/StoreContext';
import { DEMO_PRODUCTS } from '../../services/storeService';
import { HopkidIcon } from '../HopkidIcon';

export const SearchBar: React.FC<{ className?: string }> = ({
  className = '',
}) => {
  const navigate = useNavigate();
  const { recentSearches, addSearchHistory } = useStore();
  const [query, setQuery] = useState('');
  const [debounced, setDebounced] = useState('');
  const [focused, setFocused] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setDebounced(query), 180);
    return () => clearTimeout(timer);
  }, [query]);

  const suggestions = debounced.trim()
    ? DEMO_PRODUCTS.filter((p) =>
        p.name.toLowerCase().includes(debounced.trim().toLowerCase())
      ).slice(0, 4)
    : [];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;
    addSearchHistory(query);
    setFocused(false);
    navigate(`/search?q=${encodeURIComponent(query.trim())}`);
  };

  return (
    <div className={`relative ${className}`}>
      <form onSubmit={handleSubmit}>
        <HopkidIcon
          name="search"
          className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#6A0DAD]"
        />
        <input
          type="text"
          value={query}
          onFocus={() => setFocused(true)}
          onBlur={() => setTimeout(() => setFocused(false), 180)}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search for kids products..."
          aria-label="Search products"
          className="h-10 w-full rounded-full border border-[#E8E5EF] bg-[#F4EAFE]/50 pr-10 pl-10 text-sm text-[#171322] placeholder-[#6B7280] focus:border-[#6A0DAD] focus:bg-white focus:outline-none"
        />
        <HopkidIcon
          name="mic"
          className="pointer-events-none absolute top-1/2 right-3.5 h-4 w-4 -translate-y-1/2 text-[#6B7280]"
        />
      </form>

      {focused && (suggestions.length > 0 || recentSearches.length > 0) && (
        <div className="absolute right-0 left-0 z-40 mt-2 rounded-2xl border border-[#E8E5EF] bg-white p-3 shadow-xl">
          {suggestions.length > 0 ? (
            <div className="space-y-1">
              <p className="px-2 text-[11px] font-bold uppercase text-[#6B7280]">
                Products
              </p>
              {suggestions.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onMouseDown={() => {
                    addSearchHistory(item.name);
                    navigate(`/product/${item.id}`);
                  }}
                  className="flex w-full items-center gap-3 rounded-xl px-2 py-1.5 text-left text-xs font-semibold hover:bg-[#F4EAFE]"
                >
                  <img
                    src={item.images[0]}
                    alt={item.name}
                    className="h-8 w-8 rounded-lg object-cover"
                  />
                  <span className="flex-1 truncate text-[#171322]">
                    {item.name}
                  </span>
                  <span className="font-extrabold text-[#6A0DAD]">
                    ₹{item.price}
                  </span>
                </button>
              ))}
            </div>
          ) : (
            <div className="space-y-1">
              <p className="px-2 text-[11px] font-bold uppercase text-[#6B7280]">
                Recent Searches
              </p>
              <div className="flex flex-wrap gap-1.5 px-2 pt-1">
                {recentSearches.map((term) => (
                  <button
                    key={term}
                    type="button"
                    onMouseDown={() => {
                      setQuery(term);
                      navigate(`/search?q=${encodeURIComponent(term)}`);
                    }}
                    className="rounded-lg bg-[#F4EAFE] px-2.5 py-1 text-xs font-semibold text-[#6A0DAD]"
                  >
                    {term}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
