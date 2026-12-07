import React from 'react';
import { HopkidIcon } from '../HopkidIcon';

export const SizeSelector: React.FC<{
  sizes: string[];
  selected: string;
  onSelect: (size: string) => void;
}> = ({ sizes, selected, onSelect }) => (
  <div className="flex flex-wrap gap-2.5">
    {sizes.map((size) => {
      const active = size === selected;
      return (
        <button
          key={size}
          type="button"
          onClick={() => onSelect(size)}
          className={`rounded-xl border px-4 py-2 text-xs font-bold transition-all ${
            active
              ? 'border-[#3BA38B] bg-[#3BA38B] text-white shadow-xs'
              : 'border-[#EBEBEB] bg-white text-[#242424] hover:border-[#3AA08B]'
          }`}
        >
          {size}
        </button>
      );
    })}
  </div>
);

export const ColorSelector: React.FC<{
  colors: { name: string; hex: string }[];
  selected: string;
  onSelect: (colorName: string) => void;
}> = ({ colors, selected, onSelect }) => (
  <div className="flex flex-wrap gap-3">
    {colors.map((c) => {
      const active = c.name === selected;
      return (
        <button
          key={c.name}
          type="button"
          onClick={() => onSelect(c.name)}
          className={`inline-flex items-center gap-2 rounded-xl border px-3 py-1.5 text-xs font-bold transition-all ${
            active
              ? 'border-[#3BA38B] bg-[#EBF7F4] text-[#3BA38B]'
              : 'border-[#EBEBEB] bg-white text-[#242424]'
          }`}
        >
          <span
            className="h-3.5 w-3.5 rounded-full ring-1 ring-black/10"
            style={{ backgroundColor: c.hex }}
          />
          {c.name}
        </button>
      );
    })}
  </div>
);

export const QuantitySelector: React.FC<{
  quantity: number;
  onDecrement: () => void;
  onIncrement: () => void;
}> = ({ quantity, onDecrement, onIncrement }) => (
  <div className="inline-flex items-center gap-2 rounded-xl border border-[#EBEBEB] bg-[#EBF7F4]/50 px-2.5 py-1.5">
    <button
      type="button"
      onClick={onDecrement}
      aria-label="Decrease quantity"
      className="flex h-7 w-7 items-center justify-center rounded-lg text-[#3BA38B] hover:bg-white"
    >
      <HopkidIcon name="subtract" className="h-4 w-4" />
    </button>
    <span className="min-w-[24px] text-center text-sm font-extrabold text-[#242424]">
      {quantity}
    </span>
    <button
      type="button"
      onClick={onIncrement}
      aria-label="Increase quantity"
      className="flex h-7 w-7 items-center justify-center rounded-lg text-[#3BA38B] hover:bg-white"
    >
      <HopkidIcon name="add" className="h-4 w-4" />
    </button>
  </div>
);

export const SortDropdown: React.FC<{
  value: string;
  onChange: (value: string) => void;
}> = ({ value, onChange }) => (
  <select
    value={value}
    onChange={(e) => onChange(e.target.value)}
    aria-label="Sort products"
    className="h-10 rounded-xl border border-[#EBEBEB] bg-white px-3.5 text-xs font-bold text-[#242424] focus:border-[#3BA38B] focus:outline-none"
  >
    <option value="popular">Sort: Popularity</option>
    <option value="newest">Sort: Newest</option>
    <option value="price_asc">Price: Low to High</option>
    <option value="price_desc">Price: High to Low</option>
    <option value="discount">Highest Discount</option>
  </select>
);

export const Pagination: React.FC<{
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}> = ({ page, totalPages, onPageChange }) => {
  if (totalPages <= 1) return null;
  return (
    <div className="mt-8 flex items-center justify-center gap-2">
      <button
        type="button"
        disabled={page <= 1}
        onClick={() => onPageChange(page - 1)}
        className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#EBEBEB] bg-white text-[#242424] disabled:opacity-40"
      >
        <HopkidIcon name="chevronLeft" className="h-4 w-4" />
      </button>
      {Array.from({ length: totalPages }, (_, i) => i + 1).map((num) => (
        <button
          key={num}
          type="button"
          onClick={() => onPageChange(num)}
          className={`h-9 w-9 rounded-xl text-xs font-bold ${
            num === page
              ? 'bg-[#3BA38B] text-white'
              : 'border border-[#EBEBEB] bg-white text-[#242424]'
          }`}
        >
          {num}
        </button>
      ))}
      <button
        type="button"
        disabled={page >= totalPages}
        onClick={() => onPageChange(page + 1)}
        className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#EBEBEB] bg-white text-[#242424] disabled:opacity-40"
      >
        <HopkidIcon name="chevronRight" className="h-4 w-4" />
      </button>
    </div>
  );
};
