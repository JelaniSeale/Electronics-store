"use client";

import Link from "next/link";
import { useState } from "react";
import { Minus, Plus, Trash2 } from "lucide-react";
import { useStore } from "../StoreProvider";
import ProductImage from "../products/ProductImage";
import { formatTTD, salePrice } from "@/lib/format";
import type { DeliveryOption, Product } from "@/lib/types";
import { useCartLines } from "./useCartLines";

export default function CartView({ products, delivery }: { products: Product[]; delivery: DeliveryOption[] }) {
  const { ready, cart, setQuantity, remove } = useStore();
  const { lines, original, subtotal, savings, valid } = useCartLines(products);
  const [area, setArea] = useState(delivery[0]?.id ?? "");
  const fee = delivery.find((d) => d.id === area)?.feeCents ?? 0;

  if (!ready) return <p className="mt-6 text-neutral-500">Loading your cart…</p>;
  const missing = cart.filter((c) => !products.some((p) => p.id === c.id));
  if (!lines.length && !missing.length) {
    return <div className="mt-6"><p className="text-neutral-500">Your cart is empty.</p><Link href="/search" className="btn btn-dark mt-4">Start shopping</Link></div>;
  }
  return (
    <div className="mt-6 grid items-start gap-6 lg:grid-cols-[1fr_22rem]">
      <ul className="space-y-3">
        {missing.map((m) => (
          <li key={m.id} className="panel flex justify-between text-sm">An item in your cart is no longer sold.<button type="button" className="cursor-pointer underline" onClick={() => remove(m.id)}>Remove</button></li>
        ))}
        {lines.map(({ product: p, quantity, max }) => (
          <li key={p.id} className="panel flex gap-4">
            <div className="relative size-24 shrink-0 overflow-hidden rounded-xl bg-neutral-50"><ProductImage src={p.images[0]} name={p.name} type={p.category === "electronics" ? p.subcategory : p.category} sizes="96px" /></div>
            <div className="min-w-0 flex-1">
              <Link href={`/product/${p.slug}`} className="font-medium hover:underline">{p.name}</Link>
              <p className="text-sm">{formatTTD(salePrice(p))} {p.discountPercent > 0 && <><s className="text-neutral-500">{formatTTD(p.priceCents)}</s> <span className="text-emerald-700">-{p.discountPercent}%</span></>}</p>
              <div className="mt-2 flex items-center gap-1">
                <button type="button" className="cursor-pointer rounded-full border p-1.5 disabled:opacity-30" aria-label={`Decrease ${p.name}`} disabled={quantity <= 1} onClick={() => setQuantity(p.id, quantity - 1)}><Minus className="size-3" /></button>
                <span className="w-8 text-center text-sm">{quantity}</span>
                <button type="button" className="cursor-pointer rounded-full border p-1.5 disabled:opacity-30" aria-label={`Increase ${p.name}`} disabled={quantity >= max} onClick={() => setQuantity(p.id, quantity + 1)}><Plus className="size-3" /></button>
                <button type="button" className="ml-3 cursor-pointer p-1.5 text-neutral-500 hover:text-black" aria-label={`Remove ${p.name}`} onClick={() => remove(p.id)}><Trash2 className="size-4" /></button>
              </div>
              {quantity > max && <p role="alert" className="mt-1 text-xs text-red-700">{max ? `Only ${max} available. Please reduce the quantity.` : "Not available right now. Please remove it."}</p>}
            </div>
            <p className="text-sm font-semibold">{formatTTD(salePrice(p) * quantity)}</p>
          </li>
        ))}
      </ul>
      <aside className="panel space-y-3 text-sm">
        <h2 className="text-lg font-semibold">Summary</h2>
        {savings > 0 && <><Row k="Before discounts" v={formatTTD(original)} /><Row k="Discounts" v={`-${formatTTD(savings)}`} /></>}
        <Row k="Subtotal" v={formatTTD(subtotal)} />
        <label className="label">Delivery area
          <select className="field" value={area} onChange={(e) => setArea(e.target.value)}>{delivery.map((d) => <option key={d.id} value={d.id}>{d.label}</option>)}</select>
        </label>
        <Row k="Estimated delivery" v={fee ? formatTTD(fee) : "Free"} />
        <div className="flex justify-between border-t pt-3 text-base font-semibold"><span>Total</span><span>{formatTTD(subtotal + fee)}</span></div>
        {valid && !missing.length ? <Link href="/checkout" className="btn btn-dark w-full">Checkout</Link> : <button type="button" disabled className="btn btn-dark w-full">Fix cart to check out</button>}
      </aside>
    </div>
  );
}

const Row = ({ k, v }: { k: string; v: string }) => <div className="flex justify-between"><span className="text-neutral-500">{k}</span><span>{v}</span></div>;
