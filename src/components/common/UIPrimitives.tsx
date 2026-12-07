import React from 'react';
import { HopkidIcon, type HopkidWebIconName } from '../HopkidIcon';

export const PrimaryButton: React.FC<
  React.ButtonHTMLAttributes<HTMLButtonElement> & { icon?: HopkidWebIconName }
> = ({ children, icon, className = '', ...props }) => (
  <button
    type="button"
    {...props}
    className={`inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#3BA38B] to-[#057A70] px-5 py-3 text-sm font-bold text-white shadow-sm transition-all hover:opacity-95 hover:shadow-md disabled:cursor-not-allowed disabled:opacity-50 ${className}`}
  >
    {icon && <HopkidIcon name={icon} className="h-4 w-4" />}
    {children}
  </button>
);

export const SecondaryButton: React.FC<
  React.ButtonHTMLAttributes<HTMLButtonElement> & { icon?: HopkidWebIconName }
> = ({ children, icon, className = '', ...props }) => (
  <button
    type="button"
    {...props}
    className={`inline-flex items-center justify-center gap-2 rounded-xl border border-[#3BA38B] bg-[#EBF7F4]/60 px-5 py-3 text-sm font-bold text-[#3BA38B] transition-colors hover:bg-[#EBF7F4] ${className}`}
  >
    {icon && <HopkidIcon name={icon} className="h-4 w-4" />}
    {children}
  </button>
);

export const DiscountBadge: React.FC<{ label: string }> = ({ label }) => (
  <span className="inline-flex rounded-lg bg-[#3BA38B] px-2.5 py-1 text-[11px] font-bold text-white shadow-2xs">
    {label}
  </span>
);

export const ProductPrice: React.FC<{
  price: number;
  originalPrice?: number;
  size?: 'sm' | 'lg';
}> = ({ price, originalPrice, size = 'sm' }) => (
  <div className="flex items-baseline gap-2">
    <span
      className={`font-extrabold text-[#242424] ${
        size === 'lg' ? 'text-2xl' : 'text-[17px]'
      }`}
    >
      ₹{price.toLocaleString('en-IN')}
    </span>
    {originalPrice && originalPrice > price && (
      <span
        className={`font-medium text-[#545454] line-through ${
          size === 'lg' ? 'text-base' : 'text-xs'
        }`}
      >
        ₹{originalPrice.toLocaleString('en-IN')}
      </span>
    )}
  </div>
);

export const RatingWidget: React.FC<{ rating: number; count?: number }> = ({
  rating,
  count,
}) => (
  <div className="inline-flex items-center gap-1 text-xs font-bold text-[#242424]">
    <HopkidIcon name="star" className="h-3.5 w-3.5 text-[#F59E0B]" />
    <span>{rating.toFixed(1)}</span>
    {count !== undefined && (
      <span className="font-medium text-[#545454]">({count})</span>
    )}
  </div>
);

export const WishlistButton: React.FC<{
  active: boolean;
  onClick: (e: React.MouseEvent) => void;
  className?: string;
}> = ({ active, onClick, className = '' }) => (
  <button
    type="button"
    onClick={onClick}
    aria-label={active ? 'Remove from wishlist' : 'Add to wishlist'}
    className={`flex h-9 w-9 items-center justify-center rounded-full bg-white/95 text-[#545454] shadow-xs ring-1 ring-[#EBEBEB] transition-transform hover:scale-105 ${className}`}
  >
    <HopkidIcon
      name="heart"
      active={active}
      className={`h-4 w-4 ${active ? 'text-[#DB1215]' : ''}`}
    />
  </button>
);

export const AddToCartButton: React.FC<{
  onClick: (e: React.MouseEvent) => void;
  label?: string;
}> = ({ onClick, label = 'Add to Cart' }) => (
  <button
    type="button"
    onClick={onClick}
    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#EBF7F4] py-2.5 text-xs font-bold text-[#3BA38B] transition-colors hover:bg-[#3BA38B] hover:text-white"
  >
    <HopkidIcon name="cart" className="h-4 w-4" />
    {label}
  </button>
);

export const EmptyState: React.FC<{
  icon: HopkidWebIconName;
  title: string;
  subtitle: string;
  actionLabel?: string;
  onAction?: () => void;
}> = ({ icon, title, subtitle, actionLabel, onAction }) => (
  <div className="flex flex-col items-center justify-center rounded-3xl border border-[#EBEBEB] bg-white px-6 py-14 text-center">
    <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#EBF7F4] text-[#3BA38B]">
      <HopkidIcon name={icon} className="h-7 w-7" />
    </div>
    <h3 className="mt-4 text-lg font-extrabold text-[#242424]">{title}</h3>
    <p className="mt-1 max-w-sm text-sm text-[#545454]">{subtitle}</p>
    {actionLabel && onAction && (
      <PrimaryButton onClick={onAction} className="mt-5">
        {actionLabel}
      </PrimaryButton>
    )}
  </div>
);

export const LoadingState: React.FC<{ message?: string }> = ({
  message = 'Loading Hopkid styles...',
}) => (
  <div className="flex flex-col items-center justify-center py-16 text-center">
    <div className="h-9 w-9 animate-spin rounded-full border-3 border-[#D7EFE9] border-t-[#3BA38B]" />
    <p className="mt-3 text-sm font-semibold text-[#545454]">{message}</p>
  </div>
);

export const ErrorState: React.FC<{
  message: string;
  onRetry: () => void;
}> = ({ message, onRetry }) => (
  <EmptyState
    icon="error"
    title="Something went wrong"
    subtitle={message}
    actionLabel="Try Again"
    onAction={onRetry}
  />
);
