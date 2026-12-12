import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  DEMO_ADDRESSES,
  DEMO_COUPONS,
  DEMO_ORDERS,
  DEMO_PRODUCTS,
  DEMO_PROFILE,
  redeemHopKidGiftCoupon,
  verifyHopKidGiftCoupon,
} from '../services/storeService';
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
  applyCouponCode: (code: string) => { ok: boolean; message: string };
  applyHopKidGiftCoupon: (
    codeOrToken: string,
    guardianMobile?: string,
  ) => Promise<{ ok: boolean; message: string }>;
  removeCoupon: () => void;
  addAddress: (address: Omit<Address, 'id'>) => void;
  placeOrder: (params: { address: string; paymentMethod: string; deliveryFee: number }) => CustomerOrder;
  loginCustomer: (identifier: string, password: string) => { ok: boolean; error?: string };
  signupCustomer: (name: string, identifier: string, password: string) => { ok: boolean; error?: string };
  loginSocial: () => void;
  logoutCustomer: () => void;
}

const StoreContext = createContext<StoreContextValue | null>(null);

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem('hopkid_web_cart');
      if (saved) return JSON.parse(saved) as CartItem[];
    } catch {
      // ignore storage parse error
    }
    return [
      {
        product: DEMO_PRODUCTS[0],
        size: '3–4 Y',
        color: DEMO_PRODUCTS[0].colors[0].name,
        quantity: 1,
      },
      {
        product: DEMO_PRODUCTS[1],
        size: '5–6 Y',
        color: DEMO_PRODUCTS[1].colors[0].name,
        quantity: 1,
      },
    ];
  });

  const [wishlist, setWishlist] = useState<string[]>(['p1', 'p3']);
  const [recentlyViewed, setRecentlyViewed] = useState<string[]>(['p1', 'p2', 'p3']);
  const [recentSearches, setRecentSearches] = useState<string[]>([
    'Dino T-Shirt',
    'Purple Hoodie',
    'Frill Dress',
  ]);
  const [orders, setOrders] = useState<CustomerOrder[]>(DEMO_ORDERS);
  const [addresses, setAddresses] = useState<Address[]>(DEMO_ADDRESSES);
  const [appliedCoupon, setAppliedCoupon] = useState<StoreCoupon | null>(null);
  const [profile, setProfile] = useState<CustomerProfile>(DEMO_PROFILE);
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    try {
      return localStorage.getItem('hopkid_web_auth') === '1';
    } catch {
      return false;
    }
  });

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
        { product, size: chosenSize, color: chosenColor, quantity: qty },
      ];
    });
  };

  const updateCartQty = (productId: string, size: string, delta: number) => {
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
    setCart((prev) =>
      prev.filter((c) => !(c.product.id === productId && c.size === size))
    );
  };

  const clearCart = () => {
    setCart([]);
    setAppliedCoupon(null);
  };

  const toggleWishlist = (productId: string) => {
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

  const applyCouponCode = (code: string) => {
    const clean = code.trim().toUpperCase();
    const found = DEMO_COUPONS.find((c) => c.code === clean);
    if (!found) {
      return { ok: false, message: 'Invalid coupon code.' };
    }
    if (itemTotal < found.minOrderAmount) {
      return {
        ok: false,
        message: `Minimum order of ₹${found.minOrderAmount} required for ${found.code}.`,
      };
    }
    setAppliedCoupon(found);
    return { ok: true, message: `Coupon ${found.code} applied!` };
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
    setAddresses((prev) => [
      ...prev,
      { ...address, id: `addr-${Date.now()}` },
    ]);
  };

  const placeOrder = ({
    address,
    paymentMethod,
    deliveryFee,
  }: {
    address: string;
    paymentMethod: string;
    deliveryFee: number;
  }): CustomerOrder => {
    const id = `#HPK${Math.floor(2470 + Math.random() * 500)}`;
    const newOrder: CustomerOrder = {
      id,
      date: 'Nov 26, 2026',
      amount: Math.max(0, itemTotal - discountAmount + deliveryFee),
      status: 'Processing',
      paymentMethod,
      deliveryAddress: address,
      items: [...cart],
      timeline: [
        { title: 'Order Placed', date: 'Nov 26, 2026', time: 'Just now', completed: true, current: false },
        { title: 'Processing', date: 'Nov 26, 2026', time: 'In progress', completed: true, current: true },
        { title: 'Shipped', date: 'Pending', time: '--', completed: false, current: false },
        { title: 'Out for Delivery', date: 'Pending', time: '--', completed: false, current: false },
        { title: 'Delivered', date: 'Pending', time: '--', completed: false, current: false },
      ],
    };
    setOrders((prev) => [newOrder, ...prev]);
    if (appliedCoupon?.isGiftCoupon) {
      void redeemHopKidGiftCoupon({
        code: appliedCoupon.code,
        orderId: id,
        orderSubtotal: itemTotal,
        orderConfirmed: true,
      }).catch(() => {
        // Sync queue/retry handles transient failures
      });
    }
    clearCart();
    return newOrder;
  };

  const loginCustomer = (identifier: string, password: string) => {
    if (!identifier.trim() || password.length < 6) {
      return {
        ok: false,
        error: 'Enter a valid mobile/email and password (min 6 characters).',
      };
    }
    setIsAuthenticated(true);
    try {
      localStorage.setItem('hopkid_web_auth', '1');
    } catch {
      // ignore
    }
    return { ok: true };
  };

  const signupCustomer = (name: string, identifier: string, password: string) => {
    if (!name.trim() || !identifier.trim() || password.length < 6) {
      return {
        ok: false,
        error: 'Please fill in all fields (password min 6 characters).',
      };
    }
    setProfile((prev) => ({
      ...prev,
      name: name.trim(),
      email: identifier.includes('@') ? identifier.trim() : prev.email,
      phone: !identifier.includes('@') ? identifier.trim() : prev.phone,
    }));
    setIsAuthenticated(true);
    try {
      localStorage.setItem('hopkid_web_auth', '1');
    } catch {
      // ignore
    }
    return { ok: true };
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
    setIsAuthenticated(false);
    try {
      localStorage.removeItem('hopkid_web_auth');
    } catch {
      // ignore
    }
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
