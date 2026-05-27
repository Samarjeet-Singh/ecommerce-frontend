"use client";
import { createContext, useContext, useState, useEffect, useCallback } from "react";
import { useAuth } from "./AuthContext";

interface CartItem {
  productId: string;
  name: string;
  price: string;
  category: string;
  icon: string;
  quantity: number;
}

interface CartContextType {
  items: CartItem[];
  totalCount: number;
  loading: boolean;
  addToCart: (item: Omit<CartItem, "quantity">) => Promise<{ success: boolean; message: string }>;
  removeFromCart: (productId: string) => Promise<void>;
  updateQuantity: (productId: string, quantity: number) => Promise<void>;
  clearCart: () => Promise<void>;
  refreshCart: () => Promise<void>;
}

const CartContext = createContext<CartContextType>({
  items: [],
  totalCount: 0,
  loading: false,
  addToCart: async () => ({ success: false, message: "" }),
  removeFromCart: async () => {},
  updateQuantity: async () => {},
  clearCart: async () => {},
  refreshCart: async () => {},
});

export function CartProvider({ children }: { children: React.ReactNode }) {
  const { user } = useAuth();
  const [items, setItems] = useState<CartItem[]>([]);
  const [loading, setLoading] = useState(false);

  const refreshCart = useCallback(async () => {
    if (!user) { setItems([]); return; }
    setLoading(true);
    try {
      const res = await fetch("/api/cart");
      if (res.ok) {
        const data = await res.json();
        setItems(data.items ?? []);
      }
    } catch {}
    setLoading(false);
  }, [user]);

  useEffect(() => {
    refreshCart();
  }, [refreshCart]);

  const addToCart = useCallback(async (item: Omit<CartItem, "quantity">) => {
    if (!user) return { success: false, message: "Please log in to add items to your cart." };
    try {
      const res = await fetch("/api/cart", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(item),
      });
      const data = await res.json();
      if (res.ok) {
        setItems(data.items ?? []);
        return { success: true, message: "Added to cart!" };
      }
      return { success: false, message: data.error ?? "Failed to add." };
    } catch {
      return { success: false, message: "Network error." };
    }
  }, [user]);

  const removeFromCart = useCallback(async (productId: string) => {
    try {
      const res = await fetch(`/api/cart/${productId}`, { method: "DELETE" });
      if (res.ok) {
        const data = await res.json();
        setItems(data.items ?? []);
      }
    } catch {}
  }, []);

  const updateQuantity = useCallback(async (productId: string, quantity: number) => {
    try {
      const res = await fetch(`/api/cart/${productId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ quantity }),
      });
      if (res.ok) {
        const data = await res.json();
        setItems(data.items ?? []);
      }
    } catch {}
  }, []);

  const clearCart = useCallback(async () => {
    try {
      await fetch("/api/cart", { method: "DELETE" });
      setItems([]);
    } catch {}
  }, []);

  const totalCount = items.reduce((sum, i) => sum + i.quantity, 0);

  return (
    <CartContext.Provider value={{ items, totalCount, loading, addToCart, removeFromCart, updateQuantity, clearCart, refreshCart }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  return useContext(CartContext);
}
