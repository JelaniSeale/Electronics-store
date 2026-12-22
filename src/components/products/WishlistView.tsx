"use client";

import Link from "next/link";
import { useStore } from "../StoreProvider";
import type { Product } from "@/lib/types";
import ProductGrid from "./ProductGrid";

export default function WishlistView({ products }: { products: Product[] }) {
  const { wishlist, ready } = useStore();
  if (!ready) return <p className="mt-6 text-neutral-500">Loading…</p>;
  const saved = products.filter((p) => wishlist.includes(p.id));
  return saved.length ? (
    <div className="mt-6"><ProductGrid products={saved} /></div>
  ) : (
    <p className="mt-6 text-neutral-500">Nothing saved yet. <Link href="/search" className="underline">Browse products</Link></p>
  );
}
