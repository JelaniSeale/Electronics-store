import type { Product } from "./types";

const money = new Intl.NumberFormat("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
export const formatTTD = (cents: number) => `TT$${money.format(cents / 100)}`;

/** The only place the discount is applied in the app (place_order in SQL mirrors it). */
export const salePrice = (p: Pick<Product, "priceCents" | "discountPercent">) =>
  Math.round((p.priceCents * (100 - p.discountPercent)) / 100);

export const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-TT", { dateStyle: "medium", timeZone: "America/Port_of_Spain" });

export const slugify = (s: string) =>
  s.toLowerCase().normalize("NFKD").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

/** Returns +1868XXXXXXX, or null if this is not a Trinidad and Tobago number. */
export function normalisePhone(input: string) {
  const d = input.replace(/\D/g, "");
  const local = d.length === 7 ? d : /^1?868\d{7}$/.test(d) ? d.slice(-7) : null;
  return local && /^[2-9]/.test(local) ? `+1868${local}` : null;
}

/** Units a shopper may buy right now. */
export const purchasable = (p: Product) => (p.available && p.stockVerified ? Math.max(p.stock, 0) : 0);

export function availabilityLabel(p: Product, demo = false) {
  if (!p.available) return "Unavailable";
  if (!p.stockVerified) return "Availability to be confirmed";
  if (p.stock <= 0) return "Out of stock";
  const base = p.stock <= 3 ? `Only ${p.stock} left` : "In stock";
  return demo ? `${base} (demo)` : base;
}
