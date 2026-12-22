import React, { createContext, useContext, useEffect, useRef, useState } from 'react';
import { cartTotals } from '@/features/cart/pricing';
import { findVariantId } from '@/features/catalog/mappers';
import type { AuthResult } from '@/features/auth/api';
import type { DeliveryMethod } from '@/features/orders/types';
import { fetchMyProfile, mapProfile, updateMyProfile } from '@/features/account/api';
import { createMyAddress, fetchMyAddresses } from '@/features/addresses/api';
import { loginWebCustomer, logoutWebCustomer, registerWebCustomer } from '@/features/auth/api';
import { addServerCartItem, clearServerCart, fetchMyCart, mergeServerCart, removeServerCartItem, updateServerCartItem } from '@/features/cart/api';
import { validateStoreCoupon, verifyHopKidGiftCoupon } from '@/features/coupons/api';
import { createWebOrder, fetchMyOrders } from '@/features/orders/api';
import { addServerWishlistItem, fetchMyWishlist, mergeServerWishlist, removeServerWishlistItem } from '@/features/wishlist/api';
import { clearWebSession, getWebAccessToken, getWebRefreshToken, setWebAccessToken, setWebRefreshToken, WEB_SESSION_EXPIRED_EVENT } from '@/lib/session';
import type { CustomerProfile } from '@/features/account/types';
import type { Address } from '@/features/addresses/types';
import type { CartItem } from '@/features/cart/types';
import type { StoreProduct } from '@/features/catalog/types';
import type { StoreCoupon } from '@/features/coupons/types';
import type { CustomerOrder } from '@/features/orders/types';

interface PlaceOrderParams {
  address: Address;
  paymentMethod: string;
  deliveryMethod: DeliveryMethod;
}

interface StoreContextValue {
  cart: CartItem[];
  wishlist: string[];
  recentlyViewed: string[];
  recentSearches: string[];
  orders: CustomerOrder[];
  ordersLoading: boolean;
  addresses: Address[];
  profile: CustomerProfile;
  isAuthenticated: boolean;
  appliedCoupon: StoreCoupon | null;
  cartCount: number;
  itemTotal: number;
  discountAmount: number;
  taxAmount: number;
  addToCart: (product: StoreProduct, size?: string, color?: string, qty?: number) => void;
  updateCartQty: (item: CartItem, delta: number) => void;
  removeFromCart: (item: CartItem) => void;
  clearCart: () => void;
  toggleWishlist: (productId: string) => void;
  markViewed: (productId: string) => void;
  addSearchHistory: (term: string) => void;
  applyCouponCode: (code: string) => Promise<{ ok: boolean; message: string }>;
  applyHopKidGiftCoupon: (
    codeOrToken: string,
    guardianMobile?: string,
  ) => Promise<{ ok: boolean; message: string }>;
  removeCoupon: () => void;
  addAddress: (address: Omit<Address, 'id'>) => Promise<Address>;
  refreshAddresses: () => Promise<void>;
  placeOrder: (params: PlaceOrderParams) => Promise<CustomerOrder>;
  loginCustomer: (identifier: string, password: string) => Promise<{ ok: boolean; error?: string }>;
  signupCustomer: (name: string, identifier: string, password: string, mobile?: string) => Promise<{ ok: boolean; error?: string }>;
  updateCustomerProfile: (payload: { fullName?: string; email?: string; phone?: string }) => Promise<{ ok: boolean; error?: string }>;
  logoutCustomer: () => void;
}

const isSameLine = (a: CartItem, b: CartItem) =>
  a.product.id === b.product.id && a.size === b.size && a.color === b.color;

const StoreContext = createContext<StoreContextValue | null>(null);

const EMPTY_PROFILE: CustomerProfile = { name: '', email: '', phone: '' };
const STORAGE_VERSION_KEY = 'hopkid_web_state_v2';
const LEGACY_DEMO_IDS = new Set(['p1', 'p2', 'p3']);

function clearLegacyDemoStorageOnce(): void {
  try {
    if (localStorage.getItem(STORAGE_VERSION_KEY) !== '1') {
      localStorage.removeItem('hopkid_web_cart');
      localStorage.removeItem('hopkid_web_wishlist');
      localStorage.setItem(STORAGE_VERSION_KEY, '1');
    }
  } catch {
    // ignore storage errors
  }
}

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  clearLegacyDemoStorageOnce();

  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem('hopkid_web_cart');
      if (saved) {
        const parsed = JSON.parse(saved);
        return Array.isArray(parsed) ? (parsed as CartItem[]) : [];
      }
    } catch {
      // ignore storage parse error
    }
    return [];
  });

  const [wishlist, setWishlist] = useState<string[]>([]);
  const [recentlyViewed, setRecentlyViewed] = useState<string[]>([]);
  const [recentSearches, setRecentSearches] = useState<string[]>([]);
  const [orders, setOrders] = useState<CustomerOrder[]>([]);
  const [ordersLoading, setOrdersLoading] = useState(() => Boolean(getWebAccessToken()));
  const [addresses, setAddresses] = useState<Address[]>([]);
  const [appliedCoupon, setAppliedCoupon] = useState<StoreCoupon | null>(null);
  const [profile, setProfile] = useState<CustomerProfile>(() => {
    try {
      const raw = localStorage.getItem('hopkid_web_profile');
      if (raw) return JSON.parse(raw) as CustomerProfile;
    } catch {
      // ignore
    }
    return EMPTY_PROFILE;
  });
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    try {
      return Boolean(getWebAccessToken());
    } catch {
      return false;
    }
  });

  const orderKeyRef = useRef<string | null>(null);
  useEffect(() => {
    orderKeyRef.current = null;
  }, [cart, appliedCoupon]);

  const resetCustomerState = () => {
    setCart([]);
    setWishlist([]);
    setOrders([]);
    setAddresses([]);
    setAppliedCoupon(null);
    setRecentlyViewed([]);
    setProfile(EMPTY_PROFILE);
    try {
      localStorage.removeItem('hopkid_web_cart');
      localStorage.removeItem('hopkid_web_profile');
      localStorage.removeItem('hopkid_web_auth');
    } catch {
      // ignore
    }
  };

  useEffect(() => {
    const onExpired = () => {
      setIsAuthenticated(false);
      resetCustomerState();
    };
    window.addEventListener(WEB_SESSION_EXPIRED_EVENT, onExpired);
    return () => window.removeEventListener(WEB_SESSION_EXPIRED_EVENT, onExpired);
  }, []);

  useEffect(() => {
    if (!getWebAccessToken()) return;
    fetchMyProfile()
      .then((p) => {
        setProfile(p);
        localStorage.setItem('hopkid_web_profile', JSON.stringify(p));
      })
      .catch(() => {});
    fetchMyAddresses().then((list) => setAddresses(list)).catch(() => setAddresses([]));
    setOrdersLoading(true);
    fetchMyOrders()
      .then((list) => setOrders(list))
      .catch(() => setOrders([]))
      .finally(() => setOrdersLoading(false));
    fetchMyCart().then((items) => setCart(items)).catch(() => setCart([]));
    fetchMyWishlist().then((ids) => setWishlist(ids)).catch(() => setWishlist([]));
  }, [isAuthenticated]);

  useEffect(() => {
    try {
      localStorage.setItem('hopkid_web_cart', JSON.stringify(cart));
    } catch {
      // ignore
    }
  }, [cart]);

  const totals = cartTotals(cart, appliedCoupon);
  const { itemTotal } = totals;

  const addToCart = (
    product: StoreProduct,
    size?: string,
    color?: string,
    qty = 1
  ) => {
    const chosenSize = size ?? product.sizes[0];
    const chosenColor = color ?? product.colors[0]?.name ?? 'Default';
    const variantId = findVariantId(product, chosenSize, chosenColor);

    if (getWebAccessToken() && variantId) {
      void addServerCartItem(variantId, qty).then((items) => setCart(items)).catch(() => {});
    }

    setCart((prev) => {
      const idx = prev.findIndex(
        (c) =>
          c.product.id === product.id &&
          c.size === chosenSize &&
          c.color === chosenColor
      );
      if (idx >= 0) {
        const next = [...prev];
        next[idx] = { ...next[idx], quantity: next[idx].quantity + qty };
        return next;
      }
      return [
        ...prev,
        { variantId, product, size: chosenSize, color: chosenColor, quantity: qty },
      ];
    });
  };

  const updateCartQty = (item: CartItem, delta: number) => {
    const quantity = item.quantity + delta;
    if (quantity <= 0) {
      removeFromCart(item);
      return;
    }
    if (getWebAccessToken() && item.id) {
      void updateServerCartItem(item.id, quantity).then(setCart).catch(() => {});
    }
    setCart((prev) => prev.map((c) => (isSameLine(c, item) ? { ...c, quantity } : c)));
  };

  const removeFromCart = (item: CartItem) => {
    if (getWebAccessToken() && item.id) {
      void removeServerCartItem(item.id).then(setCart).catch(() => {});
    }
    setCart((prev) => prev.filter((c) => !isSameLine(c, item)));
  };

  const clearCart = () => {
    if (getWebAccessToken()) {
      void clearServerCart().catch(() => {});
    }
    setCart([]);
    setAppliedCoupon(null);
  };

  const toggleWishlist = (productId: string) => {
    const exists = wishlist.includes(productId);
    if (getWebAccessToken()) {
      if (exists) {
        void removeServerWishlistItem(productId).catch(() => {});
      } else {
        void addServerWishlistItem(productId).catch(() => {});
      }
    }
    setWishlist((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId]
    );
  };

  const markViewed = (productId: string) => {
    setRecentlyViewed((prev) => [
      productId,
      ...prev.filter((id) => id !== productId),
    ].slice(0, 6));
  };

  const addSearchHistory = (term: string) => {
    const clean = term.trim();
    if (!clean) return;
    setRecentSearches((prev) => [
      clean,
      ...prev.filter((t) => t.toLowerCase() !== clean.toLowerCase()),
    ].slice(0, 5));
  };

  const applyCouponCode = async (code: string) => {
    const clean = code.trim().toUpperCase();
    if (!clean) return { ok: false, message: 'Enter a coupon code.' };
    try {
      const coupon = await validateStoreCoupon({
        code: clean,
        cartSubtotal: itemTotal,
        cartItems: cart.map((c) => ({
          productId: c.product.id,
          quantity: c.quantity,
          unitPrice: c.product.price,
          lineSubtotal: c.product.price * c.quantity,
        })),
      });
      setAppliedCoupon(coupon);
      return { ok: true, message: `Coupon ${clean} applied (₹${coupon.maxDiscount} off)!` };
    } catch (err) {
      return {
        ok: false,
        message: err instanceof Error ? err.message : 'Invalid coupon code.',
      };
    }
  };

  const applyHopKidGiftCoupon = async (
    codeOrToken: string,
    guardianMobile?: string,
  ): Promise<{ ok: boolean; message: string }> => {
    const clean = codeOrToken.trim();
    if (!clean) return { ok: false, message: 'Enter a HopKid gift coupon code.' };
    try {
      const isToken = /^[a-f0-9]{32,}$/i.test(clean);
      const verified = await verifyHopKidGiftCoupon({
        ...(isToken ? { token: clean } : { code: clean.toUpperCase() }),
        guardianMobile: guardianMobile || profile.phone,
      });
      setAppliedCoupon({
        code: verified.code,
        title: verified.name || 'HopKid ₹1,000 Gift Coupon',
        description: `Flat ₹${verified.benefitAmount} HopKid Reward`,
        discountPercent: 0,
        maxDiscount: verified.benefitAmount,
        minOrderAmount: 0,
        expiryDate: verified.expiryDate,
        isGiftCoupon: true,
        giftPublicId: verified.publicId,
        fixedBenefitAmount: verified.benefitAmount,
      });
      return {
        ok: true,
        message: `HopKid Gift Coupon ${verified.code} applied (₹${verified.benefitAmount} off)!`,
      };
    } catch (err) {
      return {
        ok: false,
        message: err instanceof Error ? err.message : 'Unable to verify HopKid gift coupon.',
      };
    }
  };

  const removeCoupon = () => setAppliedCoupon(null);

  const refreshAddresses = async () => setAddresses(await fetchMyAddresses());

  const addAddress = async (address: Omit<Address, 'id'>) => {
    const saved = await createMyAddress(address);
    setAddresses((prev) => [...prev, saved]);
    return saved;
  };

  const placeOrder = async ({ address, paymentMethod, deliveryMethod }: PlaceOrderParams) => {
    const items = cart.flatMap((c) => {
      const variantId = c.variantId || c.product.defaultVariantId;
      return variantId ? [{ variantId, quantity: c.quantity }] : [];
    });
    if (items.length !== cart.length) {
      throw new Error('Some items in your cart are no longer available. Please remove them.');
    }

    // One key per cart, so a retry after a lost reply can't create a second order.
    orderKeyRef.current ??= crypto.randomUUID();
    const isGift = Boolean(appliedCoupon?.giftPublicId);
    const order = await createWebOrder({
      items,
      address,
      paymentMethod,
      deliveryMethod,
      couponCode: appliedCoupon && !isGift ? appliedCoupon.code : undefined,
      giftCouponCode: appliedCoupon && isGift ? appliedCoupon.code : undefined,
      idempotencyKey: orderKeyRef.current,
    });

    setOrders((prev) => [order, ...prev]);
    clearCart();
    return order;
  };

  const syncOnAuthSuccess = async (data: AuthResult) => {
    setWebAccessToken(data.accessToken);
    if (data.refreshToken) setWebRefreshToken(data.refreshToken);
    const nextProfile = mapProfile(data.customer);

    const guestCartItems = cart
      .filter((c) => c.product?.id && !LEGACY_DEMO_IDS.has(c.product.id))
      .map((c) => ({
        variantId: c.variantId || c.product.defaultVariantId || '',
        quantity: c.quantity,
      }))
      .filter((i) => Boolean(i.variantId));

    const guestWishlist = wishlist.filter((id) => !LEGACY_DEMO_IDS.has(id));

    setCart([]);
    setWishlist([]);
    setOrders([]);
    setAddresses([]);
    setAppliedCoupon(null);
    setProfile(nextProfile);
    setIsAuthenticated(true);
    try {
      localStorage.removeItem('hopkid_web_cart');
      localStorage.setItem('hopkid_web_auth', '1');
      localStorage.setItem('hopkid_web_profile', JSON.stringify(nextProfile));
    } catch {
      // ignore
    }

    if (guestCartItems.length > 0) {
      await mergeServerCart(guestCartItems).then((items) => setCart(items)).catch(() => setCart([]));
    } else {
      await fetchMyCart().then((items) => setCart(items)).catch(() => setCart([]));
    }

    if (guestWishlist.length > 0) {
      await mergeServerWishlist(guestWishlist).then((ids) => setWishlist(ids)).catch(() => setWishlist([]));
    } else {
      await fetchMyWishlist().then((ids) => setWishlist(ids)).catch(() => setWishlist([]));
    }

    await Promise.all([
      fetchMyOrders().then((list) => setOrders(list)).catch(() => setOrders([])),
      fetchMyAddresses().then((list) => setAddresses(list)).catch(() => setAddresses([])),
    ]);
  };

  const loginCustomer = async (identifier: string, password: string) => {
    if (!identifier.trim() || password.length < 6) {
      return {
        ok: false,
        error: 'Enter a valid email or mobile number and password (min 6 characters).',
      };
    }
    try {
      const data = await loginWebCustomer(identifier.trim(), password);
      await syncOnAuthSuccess(data);
      return { ok: true };
    } catch (err) {
      return { ok: false, error: err instanceof Error ? err.message : 'Invalid credentials.' };
    }
  };

  const signupCustomer = async (name: string, identifier: string, password: string, mobile?: string) => {
    if (!name.trim() || !identifier.trim() || password.length < 6) {
      return {
        ok: false,
        error: 'Please fill in all fields (password min 6 characters).',
      };
    }
    try {
      const email = identifier.includes('@') ? identifier.trim() : `${identifier.trim()}@hopkid.in`;
      const phone = mobile?.trim() || (!identifier.includes('@') ? identifier.trim() : undefined);
      const data = await registerWebCustomer({ fullName: name.trim(), email, phone, password });
      await syncOnAuthSuccess(data);
      return { ok: true };
    } catch (err) {
      return { ok: false, error: err instanceof Error ? err.message : 'Registration failed.' };
    }
  };

  const updateCustomerProfile = async (payload: { fullName?: string; email?: string; phone?: string }) => {
    try {
      const nextProfile = await updateMyProfile(payload);
      setProfile(nextProfile);
      localStorage.setItem('hopkid_web_profile', JSON.stringify(nextProfile));
      return { ok: true };
    } catch (err) {
      return { ok: false, error: err instanceof Error ? err.message : 'Unable to update profile.' };
    }
  };

  const logoutCustomer = () => {
    void logoutWebCustomer(getWebRefreshToken());
    clearWebSession(false);
    setIsAuthenticated(false);
    resetCustomerState();
  };

  return (
    <StoreContext.Provider
      value={{
        cart,
        wishlist,
        recentlyViewed,
        recentSearches,
        orders,
        ordersLoading,
        addresses,
        profile,
        isAuthenticated,
        appliedCoupon,
        ...totals,
        addToCart,
        updateCartQty,
        removeFromCart,
        clearCart,
        toggleWishlist,
        markViewed,
        addSearchHistory,
        applyCouponCode,
        applyHopKidGiftCoupon,
        removeCoupon,
        addAddress,
        refreshAddresses,
        placeOrder,
        loginCustomer,
        signupCustomer,
        updateCustomerProfile,
        logoutCustomer,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
};

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside StoreProvider');
  return ctx;
}
