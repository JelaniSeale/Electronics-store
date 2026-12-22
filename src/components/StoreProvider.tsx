"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

export type CartLine = { id: string; quantity: number };

type Store = {
  ready: boolean;
  demo: boolean;
  cart: CartLine[];
  wishlist: string[];
  recent: string[];
  count: number;
  add: (id: string, quantity: number, max: number) => void;
  setQuantity: (id: string, quantity: number) => void;
  remove: (id: string) => void;
  clear: () => void;
  toggleWish: (id: string) => void;
  view: (id: string) => void;
};

const Context = createContext<Store | null>(null);
export const useStore = () => useContext(Context)!;

function read<T>(key: string): T[] {
  try {
    const value = JSON.parse(localStorage.getItem(key) ?? "[]");
    return Array.isArray(value) ? value : [];
  } catch {
    return [];
  }
}

export default function StoreProvider({ demo, children }: { demo: boolean; children: ReactNode }) {
  const [ready, setReady] = useState(false);
  const [cart, setCart] = useState<CartLine[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [recent, setRecent] = useState<string[]>([]);

  useEffect(() => {
    const load = () => {
      setCart(read<CartLine>("cart"));
      setWishlist(read<string>("wishlist"));
      setRecent(read<string>("recent"));
      setReady(true);
    };
    load();
    window.addEventListener("storage", load); // keep tabs in step
    return () => window.removeEventListener("storage", load);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try {
      localStorage.setItem("cart", JSON.stringify(cart));
      localStorage.setItem("wishlist", JSON.stringify(wishlist));
      localStorage.setItem("recent", JSON.stringify(recent));
    } catch {
      // Storage blocked: the cart lasts for this visit only.
    }
  }, [ready, cart, wishlist, recent]);

  const value: Store = {
    ready,
    demo,
    cart,
    wishlist,
    recent,
    count: cart.reduce((n, l) => n + l.quantity, 0),
    add: (id, quantity, max) =>
      setCart((c) => {
        const current = c.find((l) => l.id === id)?.quantity ?? 0;
        const next = Math.min(current + quantity, max);
        if (next < 1) return c;
        return current ? c.map((l) => (l.id === id ? { id, quantity: next } : l)) : [...c, { id, quantity: next }];
      }),
    setQuantity: (id, quantity) =>
      setCart((c) => c.map((l) => (l.id === id ? { id, quantity: Math.max(1, quantity) } : l))),
    remove: (id) => setCart((c) => c.filter((l) => l.id !== id)),
    clear: () => setCart([]),
    toggleWish: (id) => setWishlist((w) => (w.includes(id) ? w.filter((x) => x !== id) : [id, ...w])),
    view: (id) => setRecent((r) => (r[0] === id ? r : [id, ...r.filter((x) => x !== id)].slice(0, 8))),
  };

  return <Context.Provider value={value}>{children}</Context.Provider>;
}
