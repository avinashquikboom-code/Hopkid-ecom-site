import { lazy, Suspense } from 'react';
import { Route, Routes } from 'react-router-dom';
import { EcommerceLayout } from '@/components/layout/EcommerceLayout';
import { HomePage } from '@/features/home/pages/HomePage';
import { NotFoundPage } from './NotFoundPage';
import { paths } from './paths';
import { RequireAuth } from './RequireAuth';

// Every page but the home page loads on demand, to keep the first download small.
const AccountPage = lazy(() =>
  import('@/features/account/pages/AccountPage').then((m) => ({ default: m.AccountPage }))
);
const AddressesPage = lazy(() =>
  import('@/features/addresses/pages/AddressesPage').then((m) => ({ default: m.AddressesPage }))
);
const CartPage = lazy(() =>
  import('@/features/cart/pages/CartPage').then((m) => ({ default: m.CartPage }))
);
const CategoriesPage = lazy(() =>
  import('@/features/catalog/pages/CategoriesPage').then((m) => ({ default: m.CategoriesPage }))
);
const CheckoutPage = lazy(() =>
  import('@/features/orders/pages/CheckoutPage').then((m) => ({ default: m.CheckoutPage }))
);
const LoginPage = lazy(() =>
  import('@/features/auth/pages/LoginPage').then((m) => ({ default: m.LoginPage }))
);
const OffersPage = lazy(() =>
  import('@/features/coupons/pages/OffersPage').then((m) => ({ default: m.OffersPage }))
);
const OrderSuccessPage = lazy(() =>
  import('@/features/orders/pages/OrderSuccessPage').then((m) => ({ default: m.OrderSuccessPage }))
);
const OrderTrackingPage = lazy(() =>
  import('@/features/orders/pages/OrderTrackingPage').then((m) => ({ default: m.OrderTrackingPage }))
);
const OrdersPage = lazy(() =>
  import('@/features/orders/pages/OrdersPage').then((m) => ({ default: m.OrdersPage }))
);
const ProductDetailsPage = lazy(() =>
  import('@/features/catalog/pages/ProductDetailsPage').then((m) => ({ default: m.ProductDetailsPage }))
);
const ProductListingPage = lazy(() =>
  import('@/features/catalog/pages/ProductListingPage').then((m) => ({ default: m.ProductListingPage }))
);
const RedeemCouponPage = lazy(() =>
  import('@/features/coupons/pages/RedeemCouponPage').then((m) => ({ default: m.RedeemCouponPage }))
);
const ResetPasswordPage = lazy(() =>
  import('@/features/auth/pages/ResetPasswordPage').then((m) => ({ default: m.ResetPasswordPage }))
);
const SearchPage = lazy(() =>
  import('@/features/catalog/pages/SearchPage').then((m) => ({ default: m.SearchPage }))
);
const WishlistPage = lazy(() =>
  import('@/features/wishlist/pages/WishlistPage').then((m) => ({ default: m.WishlistPage }))
);

export const AppRoutes = () => (
  <Suspense fallback={<div className="min-h-screen" aria-busy="true" />}>
    <Routes>
      <Route path={paths.login} element={<LoginPage />} />
      <Route path={paths.resetPassword} element={<ResetPasswordPage />} />
      <Route element={<EcommerceLayout />}>
        <Route path={paths.home} element={<HomePage />} />
        <Route path={paths.categories} element={<CategoriesPage />} />
        <Route path={paths.shop} element={<ProductListingPage />} />
        <Route path={paths.product} element={<ProductDetailsPage />} />
        <Route path={paths.search} element={<SearchPage />} />
        <Route path={paths.cart} element={<CartPage />} />
        <Route path={paths.wishlist} element={<WishlistPage />} />
        <Route path={paths.offers} element={<OffersPage />} />
        <Route path={paths.redeem} element={<RedeemCouponPage />} />
        <Route path={paths.account} element={<AccountPage />} />
        <Route element={<RequireAuth />}>
          <Route path={paths.checkout} element={<CheckoutPage />} />
          <Route path={paths.orderSuccess} element={<OrderSuccessPage />} />
          <Route path={paths.orders} element={<OrdersPage />} />
          <Route path={paths.tracking} element={<OrderTrackingPage />} />
          <Route path={paths.addresses} element={<AddressesPage />} />
        </Route>
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  </Suspense>
);
