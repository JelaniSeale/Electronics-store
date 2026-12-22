"use client";

import Link from "next/link";
import { Heart, Plus } from "lucide-react";
import { useStore } from "../StoreProvider";
import { availabilityLabel, purchasable } from "@/lib/format";
import type { Product } from "@/lib/types";
import Price from "./Price";
import ProductImage from "./ProductImage";

export default function ProductCard({ product: p }: { product: Product }) {
  const { add, wishlist, toggleWish, cart, demo } = useStore();
  const max = purchasable(p);
  const inCart = cart.find((l) => l.id === p.id)?.quantity ?? 0;
  const wished = wishlist.includes(p.id);
  return (
    <article className="group flex flex-col rounded-2xl border border-neutral-200 bg-white p-3 transition hover:-translate-y-0.5 hover:shadow-lg">
      <div className="relative aspect-square overflow-hidden rounded-xl bg-neutral-50">
        <Link href={`/product/${p.slug}`} aria-label={p.name} className="absolute inset-0">
          <ProductImage src={p.images[0]} name={p.name} type={p.category === "electronics" ? p.subcategory : p.category} />
        </Link>
        <span className="pointer-events-none absolute left-2 top-2 rounded-full bg-white/90 px-2 py-0.5 text-[11px] font-semibold capitalize ring-1 ring-neutral-200">{p.condition}</span>
        {p.discountPercent > 0 && <span className="pointer-events-none absolute bottom-2 left-2 rounded-full bg-neutral-900 px-2 py-0.5 text-[11px] font-semibold text-white">-{p.discountPercent}%</span>}
        <button type="button" onClick={() => toggleWish(p.id)} aria-pressed={wished} aria-label={`${wished ? "Remove" : "Save"} ${p.name} ${wished ? "from" : "to"} wishlist`} className="absolute right-2 top-2 cursor-pointer rounded-full bg-white p-2 shadow-sm">
          <Heart className={`size-4 ${wished ? "fill-neutral-900" : ""}`} />
        </button>
      </div>
      <p className="mt-3 text-xs text-neutral-500">{p.brand}</p>
      <h3 className="mb-2 text-sm font-medium leading-snug">
        <Link href={`/product/${p.slug}`} className="hover:underline">{p.name}</Link>
      </h3>
      <div className="mt-auto"><Price product={p} /></div>
      <div className="mt-2 flex items-center justify-between gap-2">
        <span className="text-xs text-neutral-500">{availabilityLabel(p, demo)}</span>
        <button type="button" disabled={inCart >= max} onClick={() => add(p.id, 1, max)} aria-label={`Add ${p.name} to cart`} className="cursor-pointer rounded-full bg-neutral-900 p-2 text-white hover:bg-neutral-700 disabled:cursor-not-allowed disabled:opacity-30">
          <Plus className="size-4" />
        </button>
      </div>
    </article>
  );
}
