"use client";

import { useStore } from "../StoreProvider";
import { purchasable, salePrice } from "@/lib/format";
import type { Product } from "@/lib/types";

/** Joins the saved cart to current product data, so prices are never stale. */
export function useCartLines(products: Product[]) {
  const { cart } = useStore();
  const lines = cart.flatMap((line) => {
    const product = products.find((p) => p.id === line.id);
    return product ? [{ ...line, product, max: purchasable(product) }] : [];
  });
  const original = lines.reduce((n, l) => n + l.product.priceCents * l.quantity, 0);
  const subtotal = lines.reduce((n, l) => n + salePrice(l.product) * l.quantity, 0);
  return { lines, original, subtotal, savings: original - subtotal, valid: lines.length > 0 && lines.every((l) => l.quantity <= l.max) };
}
