"use client";

import { useState } from "react";
import { SlidersHorizontal } from "lucide-react";
import { purchasable, salePrice } from "@/lib/format";
import { categories, type Product } from "@/lib/types";
import ProductGrid from "./ProductGrid";

const empty = { q: "", category: "", type: "", brand: "", model: "", condition: "", min: "", max: "", stock: "", discount: "" };

export default function Catalogue({ products, initialQuery = "", deals }: { products: Product[]; initialQuery?: string; deals?: boolean }) {
  const [f, setF] = useState({ ...empty, q: initialQuery });
  const [sort, setSort] = useState("newest");
  const [open, setOpen] = useState(false);
  const set = (key: keyof typeof empty, value: string) =>
    setF((old) => ({ ...old, [key]: value, ...(key === "category" || key === "type" || key === "brand" ? { model: "" } : {}) }));

  const unique = (list: Product[], key: "subcategory" | "brand" | "model") =>
    [...new Set(list.map((p) => p[key]).filter(Boolean))].sort((a, b) => a.localeCompare(b, "en", { numeric: true }));
  const inCategory = products.filter((p) => !f.category || p.category === f.category);
  const forModel = inCategory.filter((p) => (!f.type || p.subcategory === f.type) && (!f.brand || p.brand === f.brand));
  const hasPopularity = products.some((p) => p.unitsSold > 0);
  const words = f.q.toLowerCase().split(/\s+/).filter(Boolean);

  const shown = inCategory
    .filter((p) => {
      const text = [p.name, p.brand, p.model, p.subcategory, categories.find((c) => c.slug === p.category)?.name].join(" ").toLowerCase();
      const price = salePrice(p) / 100;
      return (
        words.every((w) => text.includes(w)) &&
        (!f.type || p.subcategory === f.type) &&
        (!f.brand || p.brand === f.brand) &&
        (!f.model || p.model === f.model) &&
        (!f.condition || p.condition === f.condition) &&
        (!f.min || price >= Number(f.min)) &&
        (!f.max || price <= Number(f.max)) &&
        (!f.stock || purchasable(p) > 0) &&
        (!f.discount || p.discountPercent >= Number(f.discount))
      );
    })
    .sort((a, b) =>
      sort === "low" ? salePrice(a) - salePrice(b)
      : sort === "high" ? salePrice(b) - salePrice(a)
      : sort === "popular" ? b.unitsSold - a.unitsSold
      : b.createdAt.localeCompare(a.createdAt),
    );

  const select = (key: keyof typeof empty, title: string, options: [string, string][]) => (
    <label className="label">
      {title}
      <select className="field" value={f[key]} onChange={(e) => set(key, e.target.value)}>
        <option value="">All</option>
        {options.map(([v, t]) => <option key={v} value={v}>{t}</option>)}
      </select>
    </label>
  );
  const same = (list: string[]) => list.map((x): [string, string] => [x, x]);
  const multiCategory = new Set(products.map((p) => p.category)).size > 1;

  return (
    <div className="mt-6 lg:grid lg:grid-cols-[15rem_1fr] lg:gap-8">
      <aside>
        <button type="button" className="btn btn-light mb-4 w-full lg:hidden" aria-expanded={open} onClick={() => setOpen(!open)}>
          <SlidersHorizontal className="size-4" /> Filters
        </button>
        <div className={`${open ? "grid" : "hidden"} mb-6 grid-cols-2 gap-3 lg:grid lg:grid-cols-1`}>
          <label className="label col-span-2 lg:col-span-1">
            Search
            <input className="field" type="search" value={f.q} onChange={(e) => set("q", e.target.value)} placeholder="Name, brand or model" />
          </label>
          {multiCategory && select("category", "Category", categories.map((c) => [c.slug, c.name]))}
          {select("type", "Type", same(unique(inCategory, "subcategory")))}
          {select("brand", "Brand", same(unique(inCategory, "brand")))}
          {select("model", "Model", same(unique(forModel, "model")))}
          {select("condition", "Condition", [["new", "New"], ["used", "Used"], ["refurbished", "Refurbished"]])}
          {select("stock", "Availability", [["yes", "In stock only"]])}
          {deals && select("discount", "Discount", [["3", "3% or more"], ["5", "5% or more"], ["8", "8% or more"], ["10", "10%"]])}
          <label className="label">Min TT$<input className="field" type="number" min="0" value={f.min} onChange={(e) => set("min", e.target.value)} /></label>
          <label className="label">Max TT$<input className="field" type="number" min="0" value={f.max} onChange={(e) => set("max", e.target.value)} /></label>
          <button type="button" className="btn btn-light col-span-2 lg:col-span-1" onClick={() => setF(empty)}>Clear filters</button>
        </div>
      </aside>
      <section aria-label="Products">
        <div className="mb-4 flex items-center justify-between gap-3">
          <p className="text-sm text-neutral-500" role="status">{shown.length} product{shown.length === 1 ? "" : "s"}</p>
          <label className="flex items-center gap-2 text-sm">
            Sort
            <select className="field mt-0 w-auto" value={sort} onChange={(e) => setSort(e.target.value)}>
              <option value="newest">Newest</option>
              <option value="low">Price: low to high</option>
              <option value="high">Price: high to low</option>
              {hasPopularity && <option value="popular">Popularity</option>}
            </select>
          </label>
        </div>
        {shown.length ? <ProductGrid products={shown} /> : <p className="panel text-center text-neutral-500">No products match. Try clearing the filters.</p>}
      </section>
    </div>
  );
}
