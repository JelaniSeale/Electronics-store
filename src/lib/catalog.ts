import "server-only";
import { createClient } from "@supabase/supabase-js";
import seed from "@/data/products.json";
import { defaultSettings, isSupabaseConfigured } from "./config";
import type { CategorySlug, Condition, Product, Settings } from "./types";

type Seed = {
  slug: string; name: string; category: string; subcategory: string; brand: string; model: string;
  condition: string; price: number; discountPercent: number; demoStock: number; colour: string | null;
  storage: string | null; batteryHealth: number | null; description: string; specs: unknown;
  images: string[]; imageCredit: string | null; featured: boolean; popular: boolean; isNew: boolean;
};

const demoProducts: Product[] = (seed as unknown as Seed[]).map(({ price, demoStock, ...p }) => ({
  ...p,
  id: p.slug,
  category: p.category as CategorySlug,
  condition: p.condition as Condition,
  specs: p.specs as Record<string, string>,
  priceCents: price * 100,
  stock: demoStock,
  stockVerified: true,
  available: true,
  unitsSold: 0,
  createdAt: p.isNew ? "2026-12-01" : "2026-01-01",
}));

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const fromRow = (r: any): Product => ({
  id: r.id, slug: r.slug, name: r.name, category: r.category, subcategory: r.subcategory,
  brand: r.brand, model: r.model, condition: r.condition, priceCents: r.price_cents,
  discountPercent: r.discount_percent, stock: r.stock, stockVerified: r.stock_verified,
  available: r.available, colour: r.colour, storage: r.storage, batteryHealth: r.battery_health,
  description: r.description, specs: r.specs ?? {}, images: r.images ?? [], imageCredit: r.image_credit,
  featured: r.featured, popular: r.popular, isNew: r.is_new, unitsSold: r.units_sold, createdAt: r.created_at,
});

const anon = () =>
  createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!);

/** Demo data is used only when Supabase is not configured, never as a fallback for errors. */
export async function getProducts(): Promise<Product[]> {
  if (!isSupabaseConfigured) return demoProducts;
  const { data, error } = await anon().from("products").select("*").order("created_at", { ascending: false });
  if (error) throw new Error(`Could not load products: ${error.message}`);
  return data.map(fromRow);
}

export async function getSettings(): Promise<Settings> {
  if (!isSupabaseConfigured) return defaultSettings;
  const { data, error } = await anon().from("settings").select("data").eq("id", 1).maybeSingle();
  if (error) throw new Error(`Could not load settings: ${error.message}`);
  return { ...defaultSettings, ...(data?.data ?? {}) };
}
