"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Heart, Minus, Plus } from "lucide-react";
import { useStore } from "../StoreProvider";
import { availabilityLabel, purchasable } from "@/lib/format";
import type { Product } from "@/lib/types";
import Price from "./Price";
import ProductGrid from "./ProductGrid";
import ProductImage from "./ProductImage";

export default function ProductView({ product: p, all }: { product: Product; all: Product[] }) {
  const { add, cart, wishlist, toggleWish, view, recent, ready, demo } = useStore();
  const [image, setImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const max = Math.max(purchasable(p) - (cart.find((l) => l.id === p.id)?.quantity ?? 0), 0);
  const type = p.category === "electronics" ? p.subcategory : p.category;

  useEffect(() => { if (ready) view(p.id); }, [ready, p.id]); // eslint-disable-line react-hooks/exhaustive-deps

  const related = all
    .filter((x) => x.id !== p.id && x.category === p.category)
    .sort((a, b) => Number(b.subcategory === p.subcategory) - Number(a.subcategory === p.subcategory))
    .slice(0, 4);
  const recentProducts = recent.filter((id) => id !== p.id).flatMap((id) => all.filter((x) => x.id === id)).slice(0, 4);

  const details = [
    ["Condition", p.condition[0].toUpperCase() + p.condition.slice(1)],
    ["Brand", p.brand],
    ["Model", p.model],
    ["Colour", p.colour],
    ["Storage", p.storage],
    ["Battery health", p.batteryHealth ? `${p.batteryHealth}%` : p.category === "phones" && p.condition !== "new" ? "To be confirmed" : null],
    ...Object.entries(p.specs),
  ].filter((row, i, rows) => row[1] && rows.findIndex((r) => r[0] === row[0]) === i);

  return (
    <div className="wrap py-8">
      <div className="grid gap-8 md:grid-cols-2">
        <div>
          <div className="relative aspect-square overflow-hidden rounded-3xl border border-neutral-200 bg-neutral-50">
            <ProductImage src={p.images[image]} name={p.name} type={type} sizes="(max-width: 768px) 100vw, 50vw" priority />
          </div>
          {p.images.length > 1 && (
            <div className="mt-3 flex gap-2 overflow-x-auto">
              {p.images.map((src, i) => (
                <button type="button" key={src} onClick={() => setImage(i)} aria-label={`Photo ${i + 1}`} aria-pressed={i === image} className="relative size-20 shrink-0 cursor-pointer rounded-xl border aria-pressed:border-neutral-900">
                  <ProductImage src={src} name={p.name} type={type} sizes="80px" />
                </button>
              ))}
            </div>
          )}
          {p.imageCredit && <p className="mt-2 text-xs text-neutral-500"><a href={p.imageCredit} target="_blank" rel="noopener noreferrer" className="underline">Photo source and licence</a></p>}
        </div>
        <div>
          <p className="text-sm text-neutral-500">{p.brand} · <span className="capitalize">{p.condition}</span></p>
          <h1 className="heading mt-1">{p.name}</h1>
          <div className="mt-4"><Price product={p} large /></div>
          <p className="mt-3 text-sm font-medium">{availabilityLabel(p, demo)}</p>
          <p className="mt-4 text-neutral-600">{p.description}</p>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <div className="flex items-center rounded-full border border-neutral-300">
              <button type="button" className="cursor-pointer p-3" aria-label="Decrease quantity" onClick={() => setQuantity((q) => Math.max(1, q - 1))}><Minus className="size-4" /></button>
              <span className="w-8 text-center" aria-live="polite">{quantity}</span>
              <button type="button" className="cursor-pointer p-3 disabled:opacity-30" aria-label="Increase quantity" disabled={quantity >= max} onClick={() => setQuantity((q) => q + 1)}><Plus className="size-4" /></button>
            </div>
            <button type="button" className="btn btn-dark flex-1" disabled={max < 1} onClick={() => { add(p.id, quantity, purchasable(p)); setQuantity(1); setAdded(true); }}>Add to cart</button>
            <button type="button" className="btn btn-light" onClick={() => toggleWish(p.id)} aria-pressed={wishlist.includes(p.id)} aria-label="Wishlist">
              <Heart className={`size-4 ${wishlist.includes(p.id) ? "fill-neutral-900" : ""}`} />
            </button>
          </div>
          {added && <p role="status" className="mt-3 text-sm">Added. <Link href="/cart" className="font-semibold underline">View cart</Link></p>}
          {purchasable(p) === 0 && <p className="mt-3 text-sm"><Link href="/contact" className="underline">Contact us about availability</Link></p>}
          <h2 className="mt-8 text-lg font-semibold">Specifications</h2>
          <dl className="mt-2 divide-y divide-neutral-200 text-sm">
            {details.map(([k, v]) => <div key={k} className="grid grid-cols-[9rem_1fr] gap-3 py-2"><dt className="text-neutral-500">{k}</dt><dd>{v}</dd></div>)}
          </dl>
        </div>
      </div>
      {related.length > 0 && <section className="mt-16"><h2 className="mb-4 text-2xl font-semibold">You may also like</h2><ProductGrid products={related} /></section>}
      {recentProducts.length > 0 && <section className="mt-16"><h2 className="mb-4 text-2xl font-semibold">Recently viewed</h2><ProductGrid products={recentProducts} /></section>}
    </div>
  );
}
