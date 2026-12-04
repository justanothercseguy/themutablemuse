"use client";

import React, { createContext, useCallback, useContext, useEffect, useState } from "react";
import type { CartItem } from "@/types";

interface FlyParticle {
  id: string;
  fromX: number;
  fromY: number;
  image: string;
}

interface StoreContextValue {
  cart: CartItem[];
  cartCount: number;
  cartOpen: boolean;
  setCartOpen: (open: boolean) => void;
  addToCart: (item: CartItem, sourceEl?: HTMLElement | null) => void;
  updateQty: (variantId: string, qty: number) => void;
  removeFromCart: (variantId: string) => void;
  clearCart: () => void;
  wishlist: string[];
  toggleWishlist: (productId: string) => void;
  flyParticles: FlyParticle[];
}

const StoreContext = createContext<StoreContextValue | null>(null);
const CART_STORAGE_KEY = "mutable_muse_cart_v1";
const WISHLIST_STORAGE_KEY = "mutable_muse_wishlist_v1";

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [flyParticles, setFlyParticles] = useState<FlyParticle[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const savedCart = localStorage.getItem(CART_STORAGE_KEY);
      if (savedCart) setCart(JSON.parse(savedCart));
      const savedWish = localStorage.getItem(WISHLIST_STORAGE_KEY);
      if (savedWish) setWishlist(JSON.parse(savedWish));
    } catch {
      // Ignore corrupt storage
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore quota errors
    }
  }, [cart, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(wishlist));
    } catch {
      // Ignore
    }
  }, [wishlist, hydrated]);

  const addToCart = useCallback((item: CartItem, sourceEl?: HTMLElement | null) => {
    if (sourceEl && typeof window !== "undefined") {
      const rect = sourceEl.getBoundingClientRect();
      const pid = `${Date.now()}-${Math.random()}`;
      setFlyParticles((prev) => [
        ...prev,
        {
          id: pid,
          fromX: rect.left + rect.width / 2,
          fromY: rect.top + rect.height / 2,
          image: item.image,
        },
      ]);
      setTimeout(() => {
        setFlyParticles((prev) => prev.filter((p) => p.id !== pid));
      }, 900);
    }

    setCart((prev) => {
      const idx = prev.findIndex((i) => i.variant_id === item.variant_id);
      if (idx >= 0) {
        const existing = prev[idx];
        if (existing.fulfillment_type === "digital") {
          return prev;
        }
        const updated = [...prev];
        updated[idx] = {
          ...existing,
          quantity: Math.min(20, existing.quantity + item.quantity),
          personalization: item.personalization || existing.personalization,
        };
        return updated;
      }
      return [
        ...prev,
        {
          ...item,
          quantity: item.fulfillment_type === "digital" ? 1 : item.quantity,
        },
      ];
    });
  }, []);

  const updateQty = useCallback((variantId: string, qty: number) => {
    setCart((prev) =>
      prev
        .map((i) => {
          if (i.variant_id !== variantId) return i;
          if (i.fulfillment_type === "digital") return { ...i, quantity: 1 };
          return { ...i, quantity: Math.max(0, Math.min(20, qty)) };
        })
        .filter((i) => i.quantity > 0)
    );
  }, []);

  const removeFromCart = useCallback((variantId: string) => {
    setCart((prev) => prev.filter((i) => i.variant_id !== variantId));
  }, []);

  const clearCart = useCallback(() => {
    setCart([]);
  }, []);

  const toggleWishlist = useCallback((productId: string) => {
    setWishlist((prev) =>
      prev.includes(productId) ? prev.filter((id) => id !== productId) : [...prev, productId]
    );
  }, []);

  const cartCount = cart.reduce((sum, i) => sum + i.quantity, 0);

  return (
    <StoreContext.Provider
      value={{
        cart,
        cartCount,
        cartOpen,
        setCartOpen,
        addToCart,
        updateQty,
        removeFromCart,
        clearCart,
        wishlist,
        toggleWishlist,
        flyParticles,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used inside StoreProvider");
  return ctx;
}
