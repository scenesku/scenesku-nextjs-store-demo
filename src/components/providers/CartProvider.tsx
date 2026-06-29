"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { useToast } from "./ToastProvider";
import type { CartItem } from "@/lib/types";

const STORAGE_KEY = "scenesku-cart";

interface CartContextValue {
  items: CartItem[];
  count: number;
  total: number;
  addToCart: (item: Omit<CartItem, "quantity">) => void;
  removeFromCart: (cartItemId: string) => void;
  updateQuantity: (cartItemId: string, qty: number) => void;
  clearCart: () => void;
  isDrawerOpen: boolean;
  openDrawer: () => void;
  closeDrawer: () => void;
}

const CartContext = createContext<CartContextValue>({
  items: [],
  count: 0,
  total: 0,
  addToCart: () => {},
  removeFromCart: () => {},
  updateQuantity: () => {},
  clearCart: () => {},
  isDrawerOpen: false,
  openDrawer: () => {},
  closeDrawer: () => {},
});

export function useCart() {
  return useContext(CartContext);
}

function readStorage(): CartItem[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as CartItem[]) : [];
  } catch {
    return [];
  }
}

function writeStorage(items: CartItem[]) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  } catch {
    /* quota exceeded — ignore */
  }
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(() =>
    typeof window !== "undefined" ? readStorage() : [],
  );
  const [isDrawerOpen, setDrawerOpen] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    function onStorage(e: StorageEvent) {
      if (e.key === STORAGE_KEY) {
        setItems(e.newValue ? (JSON.parse(e.newValue) as CartItem[]) : []);
      }
    }
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const persist = useCallback((next: CartItem[]) => {
    setItems(next);
    writeStorage(next);
  }, []);

  const addToCart = useCallback(
    (item: Omit<CartItem, "quantity">) => {
      setItems((prev) => {
        const idx = prev.findIndex((i) => i.cartItemId === item.cartItemId);
        const next =
          idx >= 0
            ? prev.map((i, j) => (j === idx ? { ...i, quantity: i.quantity + 1 } : i))
            : [...prev, { ...item, quantity: 1 }];
        writeStorage(next);
        return next;
      });
      toast(`Added "${item.title}" to cart`);
    },
    [toast],
  );

  const removeFromCart = useCallback((cartItemId: string) => {
    setItems((prev) => {
      const next = prev.filter((i) => i.cartItemId !== cartItemId);
      writeStorage(next);
      return next;
    });
  }, []);

  const updateQuantity = useCallback((cartItemId: string, qty: number) => {
    if (qty < 1) return;
    setItems((prev) => {
      const next = prev.map((i) =>
        i.cartItemId === cartItemId ? { ...i, quantity: qty } : i,
      );
      writeStorage(next);
      return next;
    });
  }, []);

  const clearCart = useCallback(() => {
    persist([]);
  }, [persist]);

  const openDrawer = useCallback(() => setDrawerOpen(true), []);
  const closeDrawer = useCallback(() => setDrawerOpen(false), []);

  const count = useMemo(() => items.reduce((s, i) => s + i.quantity, 0), [items]);
  const total = useMemo(() => items.reduce((s, i) => s + i.price * i.quantity, 0), [items]);

  return (
    <CartContext
      value={{
        items,
        count,
        total,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        isDrawerOpen,
        openDrawer,
        closeDrawer,
      }}
    >
      {children}
    </CartContext>
  );
}
