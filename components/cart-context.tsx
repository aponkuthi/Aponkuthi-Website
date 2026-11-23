"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

export type DeliveryZone = "inside_dhaka" | "outside_dhaka";

export interface CartItem {
  id: string; // unique key combining productId and weight e.g. "patali-1kg"
  productId: string;
  name: string;
  weight: string;
  price: number;
  quantity: number;
  image: string;
  tag?: string;
}

interface CartContextType {
  items: CartItem[];
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
  openCart: () => void;
  closeCart: () => void;
  isCheckoutOpen: boolean;
  setIsCheckoutOpen: (open: boolean) => void;
  openCheckout: () => void;
  closeCheckout: () => void;
  addItem: (item: Omit<CartItem, "quantity">, quantityToAdd?: number) => void;
  removeItem: (id: string) => void;
  updateQuantity: (id: string, delta: number) => void;
  clearCart: () => void;
  deliveryZone: DeliveryZone;
  setDeliveryZone: (zone: DeliveryZone) => void;
  deliveryFee: number;
  totalItems: number;
  subtotal: number;
  grandTotal: number;
}

const CART_STORAGE_KEY = "aponkuthi_cart_items_v2";
const ZONE_STORAGE_KEY = "aponkuthi_delivery_zone_v2";

const CartContext = createContext<CartContextType | undefined>(undefined);

const DEFAULT_INITIAL_ITEMS: CartItem[] = [
  {
    id: "patali-gur-1kg",
    productId: "patali-gur",
    name: "Khejurer Patali Gur (Solid Date Palm Jaggery)",
    weight: "1kg",
    price: 520,
    quantity: 1,
    image:
      "https://images.unsplash.com/photo-1558642452-9d2a7deb7f62?auto=format&fit=crop&q=80&w=600",
    tag: "Best Value",
  },
];

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(DEFAULT_INITIAL_ITEMS);
  const [deliveryZone, setDeliveryZone] = useState<DeliveryZone>("inside_dhaka");
  const [isOpen, setIsOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  // Load from localStorage on client mount
  useEffect(() => {
    const timer = setTimeout(() => {
      try {
        const savedCart = localStorage.getItem(CART_STORAGE_KEY);
        if (savedCart) {
          const parsed = JSON.parse(savedCart);
          if (Array.isArray(parsed)) {
            setItems(parsed);
          }
        }
        const savedZone = localStorage.getItem(ZONE_STORAGE_KEY) as DeliveryZone | null;
        if (savedZone && (savedZone === "inside_dhaka" || savedZone === "outside_dhaka")) {
          setDeliveryZone(savedZone);
        }
      } catch (e) {
        console.error("Failed to restore cart from localStorage", e);
      } finally {
        setIsLoaded(true);
      }
    }, 0);
    return () => clearTimeout(timer);
  }, []);

  // Persist to localStorage whenever items or deliveryZone change
  useEffect(() => {
    if (!isLoaded) return;
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
      localStorage.setItem(ZONE_STORAGE_KEY, deliveryZone);
    } catch (e) {
      console.error("Failed to persist cart to localStorage", e);
    }
  }, [items, deliveryZone, isLoaded]);

  const openCart = () => setIsOpen(true);
  const closeCart = () => setIsOpen(false);

  const openCheckout = () => {
    setIsOpen(false);
    setIsCheckoutOpen(true);
  };
  const closeCheckout = () => setIsCheckoutOpen(false);

  const addItem = (newItem: Omit<CartItem, "quantity">, quantityToAdd = 1) => {
    setItems((prev) => {
      const existingIndex = prev.findIndex((item) => item.id === newItem.id);
      if (existingIndex > -1) {
        return prev.map((item, idx) =>
          idx === existingIndex
            ? { ...item, quantity: item.quantity + quantityToAdd }
            : item
        );
      }
      return [...prev, { ...newItem, quantity: quantityToAdd }];
    });
    setIsOpen(true);
  };

  const removeItem = (id: string) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  };

  const updateQuantity = (id: string, delta: number) => {
    setItems((prev) =>
      prev
        .map((item) => {
          if (item.id === id) {
            const nextQuantity = item.quantity + delta;
            return nextQuantity > 0
              ? { ...item, quantity: nextQuantity }
              : null;
          }
          return item;
        })
        .filter((item): item is CartItem => item !== null)
    );
  };

  const clearCart = () => {
    setItems([]);
  };

  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const deliveryFee = items.length === 0 ? 0 : deliveryZone === "inside_dhaka" ? 70 : 120;
  const grandTotal = subtotal + deliveryFee;

  return (
    <CartContext.Provider
      value={{
        items,
        isOpen,
        setIsOpen,
        openCart,
        closeCart,
        isCheckoutOpen,
        setIsCheckoutOpen,
        openCheckout,
        closeCheckout,
        addItem,
        removeItem,
        updateQuantity,
        clearCart,
        deliveryZone,
        setDeliveryZone,
        deliveryFee,
        totalItems,
        subtotal,
        grandTotal,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
}
