"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { CatalogProduct } from "@/data/catalog/types";
import { quoteLineFromProduct, type QuoteLine } from "./types";

const STORAGE_KEY = "bsw-quote-cart";

type QuoteCartContextValue = {
  items: QuoteLine[];
  count: number;
  ready: boolean;
  addItem: (product: CatalogProduct, quantity?: number) => void;
  updateQuantity: (slug: string, quantity: number) => void;
  updateNote: (slug: string, note: string) => void;
  removeItem: (slug: string) => void;
  clear: () => void;
  getItem: (slug: string) => QuoteLine | undefined;
};

const QuoteCartContext = createContext<QuoteCartContextValue | null>(null);

function readStoredItems(): QuoteLine[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as QuoteLine[];
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((item) => item?.slug && item?.name && item.quantity > 0);
  } catch {
    return [];
  }
}

export function QuoteCartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<QuoteLine[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setItems(readStoredItems());
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items, ready]);

  const addItem = useCallback((product: CatalogProduct, quantity = 1) => {
    const incoming = Math.max(1, Math.floor(quantity));
    setItems((current) => {
      const existing = current.find((item) => item.slug === product.slug);
      if (existing) {
        return current.map((item) =>
          item.slug === product.slug
            ? { ...item, quantity: item.quantity + incoming }
            : item
        );
      }
      return [...current, quoteLineFromProduct(product, incoming)];
    });
  }, []);

  const updateQuantity = useCallback((slug: string, quantity: number) => {
    const next = Math.floor(quantity);
    setItems((current) => {
      if (next < 1) return current.filter((item) => item.slug !== slug);
      return current.map((item) => (item.slug === slug ? { ...item, quantity: next } : item));
    });
  }, []);

  const updateNote = useCallback((slug: string, note: string) => {
    setItems((current) =>
      current.map((item) => (item.slug === slug ? { ...item, note: note || undefined } : item))
    );
  }, []);

  const removeItem = useCallback((slug: string) => {
    setItems((current) => current.filter((item) => item.slug !== slug));
  }, []);

  const clear = useCallback(() => setItems([]), []);

  const getItem = useCallback(
    (slug: string) => items.find((item) => item.slug === slug),
    [items]
  );

  const value = useMemo<QuoteCartContextValue>(
    () => ({
      items,
      count: items.reduce((sum, item) => sum + item.quantity, 0),
      ready,
      addItem,
      updateQuantity,
      updateNote,
      removeItem,
      clear,
      getItem,
    }),
    [items, ready, addItem, updateQuantity, updateNote, removeItem, clear, getItem]
  );

  return <QuoteCartContext.Provider value={value}>{children}</QuoteCartContext.Provider>;
}

export function useQuoteCart() {
  const context = useContext(QuoteCartContext);
  if (!context) {
    throw new Error("useQuoteCart must be used within QuoteCartProvider");
  }
  return context;
}
