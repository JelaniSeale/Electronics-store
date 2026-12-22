"use server";

import { redirect } from "next/navigation";
import { requireAdminWrite } from "@/lib/auth";
import { slugify } from "@/lib/format";
import { categories, conditions, orderStatuses, type Settings } from "@/lib/types";

const str = (f: FormData, k: string, max = 200) => String(f.get(k) ?? "").trim().slice(0, max);
const fail = (path: string, message: string): never => redirect(`${path}?error=${encodeURIComponent(message)}`);
const imageTypes: Record<string, string> = { "image/jpeg": "jpg", "image/png": "png", "image/webp": "webp", "image/avif": "avif" };

export async function saveProduct(form: FormData) {
  const db = await requireAdminWrite();
  const id = str(form, "id", 40);
  const back = id ? `/admin/products/${id}` : "/admin/products/new";
  const name = str(form, "name");
  const price = Math.round(Number(form.get("price")) * 100);
  const discount = Number(form.get("discount"));
  const stock = Number(form.get("stock"));
  const battery = str(form, "battery_health") ? Number(form.get("battery_health")) : null;
  const category = str(form, "category");
  const condition = str(form, "condition");

  if (!name || !str(form, "brand")) fail(back, "Name and brand are required.");
  if (!(price > 0)) fail(back, "Enter a price above zero.");
  if (!Number.isInteger(discount) || discount < 0 || discount > 10) fail(back, "Discount must be a whole number from 0 to 10.");
  if (!Number.isInteger(stock) || stock < 0) fail(back, "Stock must be a whole number, 0 or more.");
  if (battery !== null && !(battery >= 1 && battery <= 100)) fail(back, "Battery health must be from 1 to 100.");
  if (!categories.some((c) => c.slug === category) || !(conditions as readonly string[]).includes(condition)) fail(back, "Choose a category and condition.");

  const specs = Object.fromEntries(
    str(form, "specs", 4000).split("\n").flatMap((line) => {
      const i = line.indexOf(":");
      const key = line.slice(0, i).trim(), value = line.slice(i + 1).trim();
      return i > 0 && key && value ? [[key, value]] : [];
    }),
  );
  const images = str(form, "images", 4000).split("\n").map((s) => s.trim()).filter((s) => /^(https:\/\/|\/)/.test(s));

  const files = form.getAll("upload").filter((f): f is File => f instanceof File && f.size > 0);
  for (const file of files) {
    const ext = imageTypes[file.type];
    if (!ext) fail(back, "Photos must be JPG, PNG, WebP or AVIF.");
    const path = `${crypto.randomUUID()}.${ext}`;
    const { error } = await db.storage.from("products").upload(path, file, { contentType: file.type });
    if (error) fail(back, `Upload failed: ${error.message}`);
    images.push(db.storage.from("products").getPublicUrl(path).data.publicUrl);
  }

  const row = {
    name, slug: slugify(str(form, "slug") || `${name} ${condition === "new" ? "" : condition}`), category, condition,
    subcategory: str(form, "subcategory"), brand: str(form, "brand"), model: str(form, "model"),
    price_cents: price, discount_percent: discount, stock, battery_health: battery,
    stock_verified: form.has("stock_verified"), available: form.has("available"),
    featured: form.has("featured"), popular: form.has("popular"), is_new: form.has("is_new"),
    colour: str(form, "colour") || null, storage: str(form, "storage") || null,
    description: str(form, "description", 3000), specs, images, image_credit: str(form, "image_credit", 500) || null,
  };
  const { error } = id ? await db.from("products").update(row).eq("id", id) : await db.from("products").insert(row);
  if (error) fail(back, error.code === "23505" ? "Another product already uses that web address (slug)." : error.message);
  redirect("/admin/products?saved=1");
}

export async function deleteProduct(form: FormData) {
  const db = await requireAdminWrite();
  const { error } = await db.from("products").delete().eq("id", str(form, "id", 40));
  if (error) fail("/admin/products", error.message);
  redirect("/admin/products?saved=1");
}

export async function updateOrderStatus(form: FormData) {
  const db = await requireAdminWrite();
  const id = str(form, "id", 40);
  const status = str(form, "status", 20);
  if (!(orderStatuses as readonly string[]).includes(status)) fail(`/admin/orders/${id}`, "Unknown status.");
  const { error } = await db.rpc("set_order_status", { p_order: id, p_status: status });
  if (error) fail(`/admin/orders/${id}`, error.message);
  redirect(`/admin/orders/${id}`);
}

export async function markPaid(form: FormData) {
  const db = await requireAdminWrite();
  const id = str(form, "id", 40);
  const { error } = await db.rpc("mark_paid", { p_order: id, p_provider: "manual", p_reference: str(form, "reference", 100) || null });
  if (error) fail(`/admin/orders/${id}`, error.message);
  redirect(`/admin/orders/${id}`);
}

export async function saveSettings(form: FormData) {
  const db = await requireAdminWrite();
  const link = (k: string) => { const v = str(form, k, 300); return v.startsWith("https://") ? v : ""; };
  const delivery: Settings["delivery"] = [];
  for (let i = 0; i < 8; i++) {
    const label = str(form, `d_label_${i}`, 80);
    if (!label) continue;
    const fee = Math.round(Number(form.get(`d_fee_${i}`) || 0) * 100);
    if (!(fee >= 0)) fail("/admin/settings", "Delivery fees cannot be negative.");
    delivery.push({ id: str(form, `d_id_${i}`, 80) || slugify(label), label, feeCents: fee, enabled: form.has(`d_on_${i}`) });
  }
  if (!delivery.some((d) => d.enabled)) fail("/admin/settings", "Keep at least one delivery option switched on.");
  const data: Settings = {
    storeName: str(form, "storeName", 80) || "[STORE NAME]",
    phone: str(form, "phone", 40), email: str(form, "email", 120), address: str(form, "address", 200),
    social: { facebook: link("facebook"), instagram: link("instagram"), tiktok: link("tiktok"), whatsapp: link("whatsapp") },
    delivery,
    payments: { card: form.has("card"), bank: form.has("bank"), cod: form.has("cod"), bankInstructions: str(form, "bankInstructions", 1000) },
    vatRegistered: form.has("vatRegistered"),
  };
  const { error } = await db.from("settings").upsert({ id: 1, data });
  if (error) fail("/admin/settings", error.message);
  redirect("/admin/settings?saved=1");
}
