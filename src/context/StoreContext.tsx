import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  addServerCartItem,
  addServerWishlistItem,
  clearServerCart,
  createMyAddress,
  createWebOrder,
  fetchMyAddresses,
  fetchMyCart,
  fetchMyOrders,
  fetchMyProfile,
  fetchMyWishlist,
  loginWebCustomer,
  logoutWebCustomer,
  mergeServerCart,
  mergeServerWishlist,
  redeemHopKidGiftCoupon,
  registerWebCustomer,
  removeServerCartItem,
  removeServerWishlistItem,
  updateMyProfile,
  updateServerCartItem,
  validateStoreCoupon,
  verifyHopKidGiftCoupon,
} from '../services/storeService';
import {
  clearWebSession,
  getWebAccessToken,
  getWebRefreshToken,
  setWebAccessToken,
  setWebRefreshToken,
  WEB_SESSION_EXPIRED_EVENT,
} from '../services/apiClient';
import type {
  Address,
  CartItem,
  CustomerOrder,
  CustomerProfile,
  StoreCoupon,
  StoreProduct,
} from '../types/store';

interface StoreContextValue {
  cart: CartItem[];
  wishlist: string[];
  recentlyViewed: string[];
  recentSearches: string[];
  orders: CustomerOrder[];
  addresses: Address[];
  profile: CustomerProfile;
  isAuthenticated: boolean;
  appliedCoupon: StoreCoupon | null;
  cartCount: number;
  itemTotal: number;
  discountAmount: number;
  shippingFee: number;
  taxAmount: number;
  grandTotal: number;
  addToCart: (product: StoreProduct, size?: string, color?: string, qty?: number) => void;
  updateCartQty: (productId: string, size: string, delta: number) => void;
  removeFromCart: (productId: string, size: string) => void;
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
  addAddress: (address: Omit<Address, 'id'>) => void;
  placeOrder: (params: { address: string; paymentMethod: string; deliveryFee: number }) => Promise<CustomerOrder>;
  loginCustomer: (identifier: string, password: string) => Promise<{ ok: boolean; error?: string }>;
  signupCustomer: (name: string, identifier: string, password: string, mobile?: string) => Promise<{ ok: boolean; error?: string }>;
  updateCustomerProfile: (payload: { fullName?: string; email?: string; phone?: string }) => Promise<{ ok: boolean; error?: string }>;
  loginSocial: () => void;
  logoutCustomer: () => void;
}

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
    fetchMyOrders().then((list) => setOrders(list)).catch(() => setOrders([]));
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

  const cartCount = cart.reduce((sum, i) => sum + i.quantity, 0);
  const itemTotal = cart.reduce((sum, i) => sum + i.product.price * i.quantity, 0);
  const discountAmount = appliedCoupon
    ? appliedCoupon.isGiftCoupon
      ? Math.min(appliedCoupon.fixedBenefitAmount ?? 1000, itemTotal)
      : itemTotal >= appliedCoupon.minOrderAmount
        ? Math.min(
            appliedCoupon.maxDiscount,
            Math.round((itemTotal * appliedCoupon.discountPercent) / 100)
          )
        : 0
    : 0;
  const shippingFee = itemTotal >= 999 || itemTotal === 0 ? 0 : 49;
  const taxAmount = Math.round((itemTotal - discountAmount) * 0.05);
  const grandTotal = Math.max(0, itemTotal - discountAmount + shippingFee);

  const addToCart = (
    product: StoreProduct,
    size?: string,
    color?: string,
    qty = 1
  ) => {
    const chosenSize = size ?? product.sizes[0];
    const chosenColor = color ?? product.colors[0]?.name ?? 'Default';
    const matchedVariant = product.variants?.find(
      (v) => !chosenSize || v.size === chosenSize
    );
    const variantId = matchedVariant?.id || product.defaultVariantId;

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

  const updateCartQty = (productId: string, size: string, delta: number) => {
    const target = cart.find((c) => c.product.id === productId && c.size === size);
    if (getWebAccessToken() && target?.id) {
      const nextQty = target.quantity + delta;
      if (nextQty <= 0) {
        void removeServerCartItem(target.id).then((items) => setCart(items)).catch(() => {});
      } else {
        void updateServerCartItem(target.id, nextQty).then((items) => setCart(items)).catch(() => {});
      }
    }
    setCart((prev) =>
      prev
        .map((c) =>
          c.product.id === productId && c.size === size
            ? { ...c, quantity: c.quantity + delta }
            : c
        )
        .filter((c) => c.quantity > 0)
    );
  };

  const removeFromCart = (productId: string, size: string) => {
    const target = cart.find((c) => c.product.id === productId && c.size === size);
    if (getWebAccessToken() && target?.id) {
      void removeServerCartItem(target.id).then((items) => setCart(items)).catch(() => {});
    }
    setCart((prev) =>
      prev.filter((c) => !(c.product.id === productId && c.size === size))
    );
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
      const res = await validateStoreCoupon({
        code: clean,
        cartSubtotal: itemTotal,
        cartItems: cart.map((c) => ({
          productId: c.product.id,
          quantity: c.quantity,
          unitPrice: c.product.price,
          lineSubtotal: c.product.price * c.quantity,
        })),
      });
      const offer = res?.appliedOffer;
      setAppliedCoupon({
        code: offer?.code || clean,
        title: offer?.name || clean,
        description: offer?.description || `Discount ₹${res?.discountTotal || 0}`,
        discountPercent: offer?.type === 'PERCENTAGE' ? Number(offer.discountValue || 0) : 0,
        maxDiscount: Number(res?.discountTotal || offer?.maxDiscountAmount || 0),
        minOrderAmount: Number(offer?.minOrderAmount || 0),
        expiryDate: offer?.endsAt ? new Date(offer.endsAt).toLocaleDateString('en-IN') : '',
        fixedBenefitAmount: Number(res?.discountTotal || 0),
        isGiftCoupon: offer?.type !== 'PERCENTAGE',
      });
      return { ok: true, message: `Coupon ${clean} applied (₹${res?.discountTotal || 0} off)!` };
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

  const addAddress = (address: Omit<Address, 'id'>) => {
    if (getWebAccessToken()) {
      void createMyAddress(address)
        .then((saved) => setAddresses((prev) => [...prev, saved]))
        .catch(() => setAddresses((prev) => [...prev, { ...address, id: `addr-${Date.now()}` }]));
      return;
    }
    setAddresses((prev) => [...prev, { ...address, id: `addr-${Date.now()}` }]);
  };

  const placeOrder = async ({
    address,
    paymentMethod,
    deliveryFee,
  }: {
    address: string;
    paymentMethod: string;
    deliveryFee: number;
  }): Promise<CustomerOrder> => {
    const idempotencyKey = `web-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
    let orderId = `#HPK${Math.floor(2470 + Math.random() * 500)}`;

    const backendItems = cart
      .map((c) => ({
        variantId: c.variantId || c.product.defaultVariantId || '',
        quantity: c.quantity,
      }))
      .filter((i) => Boolean(i.variantId));

    if (getWebAccessToken() && backendItems.length > 0) {
      const created = await createWebOrder({
        items: backendItems,
        shippingAddress: { line1: address, city: 'Mumbai', state: 'Maharashtra', postalCode: '400001' },
        paymentMethod,
        couponCode: appliedCoupon && !appliedCoupon.isGiftCoupon ? appliedCoupon.code : undefined,
        idempotencyKey,
      });
      if (created?.orderNumber) orderId = created.orderNumber;
    }

    const newOrder: CustomerOrder = {
      id: orderId,
      date: new Date().toLocaleDateString('en-IN', { month: 'short', day: 'numeric', year: 'numeric' }),
      amount: Math.max(0, itemTotal - discountAmount + deliveryFee),
      status: 'Processing',
      paymentMethod,
      deliveryAddress: address,
      items: [...cart],
      timeline: [
        { title: 'Order Placed', date: new Date().toLocaleDateString('en-IN'), time: 'Just now', completed: true, current: false },
        { title: 'Processing', date: new Date().toLocaleDateString('en-IN'), time: 'In progress', completed: true, current: true },
        { title: 'Shipped', date: 'Pending', time: '--', completed: false, current: false },
        { title: 'Out for Delivery', date: 'Pending', time: '--', completed: false, current: false },
        { title: 'Delivered', date: 'Pending', time: '--', completed: false, current: false },
      ],
    };
    setOrders((prev) => [newOrder, ...prev]);
    if (appliedCoupon?.isGiftCoupon && appliedCoupon.giftPublicId) {
      void redeemHopKidGiftCoupon({
        code: appliedCoupon.code,
        orderId,
        orderSubtotal: itemTotal,
        orderConfirmed: true,
      }).catch(() => {});
    }
    clearCart();
    return newOrder;
  };

  const syncOnAuthSuccess = async (data: any) => {
    const customer = data?.customer || data?.user || data;
    setWebAccessToken(data.accessToken || data.token);
    if (data.refreshToken) setWebRefreshToken(data.refreshToken);
    const nextProfile: CustomerProfile = {
      name: customer?.fullName || customer?.name || 'Customer',
      email: customer?.email || '',
      phone: customer?.phone || customer?.mobile || '',
    };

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
      if (data?.accessToken) {
        await syncOnAuthSuccess(data);
        return { ok: true };
      }
      return loginCustomer(email, password);
    } catch (err) {
      return { ok: false, error: err instanceof Error ? err.message : 'Registration failed.' };
    }
  };

  const updateCustomerProfile = async (payload: { fullName?: string; email?: string; phone?: string }) => {
    try {
      const updated = await updateMyProfile(payload);
      const nextProfile: CustomerProfile = {
        name: updated?.fullName || profile.name,
        email: updated?.email || profile.email,
        phone: updated?.phone || profile.phone,
      };
      setProfile(nextProfile);
      localStorage.setItem('hopkid_web_profile', JSON.stringify(nextProfile));
      return { ok: true };
    } catch (err) {
      return { ok: false, error: err instanceof Error ? err.message : 'Unable to update profile.' };
    }
  };

  const loginSocial = () => {
    setIsAuthenticated(true);
    try {
      localStorage.setItem('hopkid_web_auth', '1');
    } catch {
      // ignore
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
        addresses,
        profile,
        isAuthenticated,
        appliedCoupon,
        cartCount,
        itemTotal,
        discountAmount,
        shippingFee,
        taxAmount,
        grandTotal,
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
        placeOrder,
        loginCustomer,
        signupCustomer,
        updateCustomerProfile,
        loginSocial,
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
