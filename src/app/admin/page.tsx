import type { Metadata } from "next";
import Link from "next/link";
import AdminShell from "@/components/admin/AdminShell";
import { requireAdmin } from "@/lib/auth";
import { getProducts } from "@/lib/catalog";
import { formatTTD } from "@/lib/format";
import { getAllOrders } from "@/lib/orders";

export const metadata: Metadata = { title: "Admin", robots: { index: false } };

export default async function Admin() {
  const { demo } = await requireAdmin();
  const [orders, products] = await Promise.all([getAllOrders(demo), getProducts()]);
  const real = orders.filter((o) => !o.is_test);
  const low = products.filter((p) => p.available && p.stockVerified && p.stock <= 3);
  const stats = [
    ["Total orders", real.length],
    ["Revenue received", formatTTD(real.filter((o) => o.payment_status === "paid" && o.status !== "cancelled").reduce((n, o) => n + o.total_cents, 0))],
    ["Pending orders", real.filter((o) => o.status === "pending").length],
    ["Delivered orders", real.filter((o) => o.status === "delivered").length],
    ["Products", products.length],
    ["Units in stock", products.filter((p) => p.stockVerified).reduce((n, p) => n + p.stock, 0)],
    ["Low or out of stock", low.length],
    ["Stock not confirmed", products.filter((p) => !p.stockVerified).length],
  ];
  return (
    <AdminShell title="Overview" demo={demo}>
      <dl className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {stats.map(([k, v]) => <div key={k} className="panel"><dt className="text-sm text-neutral-500">{k}</dt><dd className="mt-1 text-2xl font-semibold">{v}</dd></div>)}
      </dl>
      <h2 className="mt-8 text-xl font-semibold">Low stock</h2>
      <ul className="panel mt-3 divide-y text-sm">
        {low.map((p) => <li key={p.id} className="flex justify-between py-2"><Link href={`/admin/products/${p.id}`} className="underline">{p.name}</Link><span>{p.stock} left</span></li>)}
        {!low.length && <li className="text-neutral-500">Nothing is running low.</li>}
      </ul>
    </AdminShell>
  );
}
