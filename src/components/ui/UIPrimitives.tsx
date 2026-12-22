import React from 'react';
import { HopkidIcon, type HopkidWebIconName } from './HopkidIcon';

export const PrimaryButton: React.FC<
  React.ButtonHTMLAttributes<HTMLButtonElement> & { icon?: HopkidWebIconName }
> = ({ children, icon, className = '', ...props }) => (
  <button
    type="button"
    {...props}
    className={`inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-brand to-brand-dark px-5 py-3 text-sm font-bold text-white shadow-sm transition-all hover:opacity-95 hover:shadow-md disabled:cursor-not-allowed disabled:opacity-50 ${className}`}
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
    className={`inline-flex items-center justify-center gap-2 rounded-xl border border-brand bg-mint/60 px-5 py-3 text-sm font-bold text-brand transition-colors hover:bg-mint ${className}`}
  >
    {icon && <HopkidIcon name={icon} className="h-4 w-4" />}
    {children}
  </button>
);

export const DiscountBadge: React.FC<{ label: string }> = ({ label }) => (
  <span className="inline-flex rounded-lg bg-brand px-2.5 py-1 text-[11px] font-bold text-white shadow-2xs">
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
      className={`font-extrabold text-ink ${
        size === 'lg' ? 'text-2xl' : 'text-[17px]'
      }`}
    >
      ₹{price.toLocaleString('en-IN')}
    </span>
    {originalPrice && originalPrice > price && (
      <span
        className={`font-medium text-ink-muted line-through ${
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
}) => count === 0 || rating === 0 ? null : (
  <div className="inline-flex items-center gap-1 text-xs font-bold text-ink">
    <HopkidIcon name="star" className="h-3.5 w-3.5 text-[#F59E0B]" />
    <span>{rating.toFixed(1)}</span>
    {count !== undefined && (
      <span className="font-medium text-ink-muted">({count})</span>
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
    className={`flex h-9 w-9 items-center justify-center rounded-full bg-white/95 text-ink-muted shadow-xs ring-1 ring-line transition-transform hover:scale-105 ${className}`}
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
    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-mint py-2.5 text-xs font-bold text-brand transition-colors hover:bg-brand hover:text-white"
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
  <div className="flex flex-col items-center justify-center rounded-3xl border border-line bg-white px-6 py-14 text-center">
    <div className="flex h-16 w-16 items-center justify-center rounded-full bg-mint text-brand">
      <HopkidIcon name={icon} className="h-7 w-7" />
    </div>
    <h3 className="mt-4 text-lg font-extrabold text-ink">{title}</h3>
    <p className="mt-1 max-w-sm text-sm text-ink-muted">{subtitle}</p>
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
    <div className="h-9 w-9 animate-spin rounded-full border-3 border-mint-strong border-t-brand" />
    <p className="mt-3 text-sm font-semibold text-ink-muted">{message}</p>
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
