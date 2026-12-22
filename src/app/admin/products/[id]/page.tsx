import type { Metadata } from "next";
import { notFound } from "next/navigation";
import AdminShell from "@/components/admin/AdminShell";
import { requireAdmin } from "@/lib/auth";
import { getProducts } from "@/lib/catalog";
import { categories, conditions } from "@/lib/types";
import { deleteProduct, saveProduct } from "../../actions";

export const metadata: Metadata = { title: "Admin: edit product", robots: { index: false } };

type Props = { params: Promise<{ id: string }>; searchParams: Promise<{ error?: string }> };

/** /admin/products/new creates; any other id edits. */
export default async function EditProduct({ params, searchParams }: Props) {
  const { demo } = await requireAdmin();
  const { id } = await params;
  const { error } = await searchParams;
  const p = id === "new" ? null : (await getProducts()).find((x) => x.id === id);
  if (id !== "new" && !p) notFound();

  const input = (name: string, title: string, value: string | number | null | undefined, props: React.InputHTMLAttributes<HTMLInputElement> = {}) => (
    <label className="label">{title}<input name={name} defaultValue={value ?? ""} className="field" {...props} /></label>
  );
  const check = (name: string, title: string, on: boolean) => (
    <label className="flex items-center gap-2 text-sm"><input type="checkbox" name={name} defaultChecked={on} className="size-4 accent-neutral-900" />{title}</label>
  );

  return (
    <AdminShell title={p ? p.name : "Add product"} demo={demo} error={error}>
      <form action={saveProduct} className="panel grid gap-4 sm:grid-cols-2">
        <input type="hidden" name="id" value={p?.id ?? ""} />
        {input("name", "Name", p?.name, { required: true })}
        {input("slug", "Web address (blank to generate)", p?.slug)}
        <label className="label">Category<select name="category" defaultValue={p?.category} className="field">{categories.map((c) => <option key={c.slug} value={c.slug}>{c.name}</option>)}</select></label>
        {input("subcategory", "Type (e.g. PlayStation, Keyboards, Mid-range)", p?.subcategory)}
        {input("brand", "Brand", p?.brand, { required: true })}
        {input("model", "Model", p?.model)}
        <label className="label">Condition<select name="condition" defaultValue={p?.condition} className="field capitalize">{conditions.map((c) => <option key={c} value={c}>{c}</option>)}</select></label>
        {input("price", "Original price (TT$)", p ? p.priceCents / 100 : "", { type: "number", step: "0.01", min: "0.01", required: true })}
        {input("discount", "Discount % (0 to 10)", p?.discountPercent ?? 0, { type: "number", min: 0, max: 10, required: true })}
        {input("stock", "Stock quantity", p?.stock ?? 0, { type: "number", min: 0, required: true })}
        {input("colour", "Colour", p?.colour)}
        {input("storage", "Storage", p?.storage)}
        {input("battery_health", "Battery health % (used phones)", p?.batteryHealth, { type: "number", min: 1, max: 100 })}
        {input("image_credit", "Photo credit link", p?.imageCredit)}
        <label className="label sm:col-span-2">Description<textarea name="description" rows={3} defaultValue={p?.description} className="field" /></label>
        <label className="label sm:col-span-2">Specifications (one per line, as Name: value)
          <textarea name="specs" rows={8} defaultValue={p ? Object.entries(p.specs).map(([k, v]) => `${k}: ${v}`).join("\n") : ""} className="field font-mono" />
        </label>
        <label className="label sm:col-span-2">Photo links (one per line; the first is the main photo)<textarea name="images" rows={3} defaultValue={p?.images.join("\n")} className="field" /></label>
        <label className="label sm:col-span-2">Upload photos (under 4 MB in total)<input type="file" name="upload" multiple accept="image/jpeg,image/png,image/webp,image/avif" className="field" /></label>
        <div className="flex flex-wrap gap-4 sm:col-span-2">
          {check("available", "Available for sale", p?.available ?? true)}
          {check("stock_verified", "I have confirmed this stock", p?.stockVerified ?? false)}
          {check("featured", "Featured", p?.featured ?? false)}
          {check("popular", "Popular pick", p?.popular ?? false)}
          {check("is_new", "New arrival", p?.isNew ?? false)}
        </div>
        <button className="btn btn-dark sm:col-span-2" disabled={demo}>Save product</button>
      </form>
      {p && !demo && (
        <details className="mt-4 text-sm">
          <summary className="cursor-pointer text-red-700">Delete this product</summary>
          <form action={deleteProduct} className="mt-2"><input type="hidden" name="id" value={p.id} /><button className="btn btn-light">Yes, delete permanently</button></form>
        </details>
      )}
    </AdminShell>
  );
}
