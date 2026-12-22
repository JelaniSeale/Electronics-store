import type { Metadata } from "next";
import Link from "next/link";
import AdminShell from "@/components/admin/AdminShell";
import { requireAdmin } from "@/lib/auth";
import { getProducts } from "@/lib/catalog";
import { availabilityLabel, formatTTD, salePrice } from "@/lib/format";

export const metadata: Metadata = { title: "Admin: products", robots: { index: false } };

export default async function AdminProducts({ searchParams }: { searchParams: Promise<{ q?: string; error?: string; saved?: string }> }) {
  const { demo } = await requireAdmin();
  const { q = "", error, saved } = await searchParams;
  const products = (await getProducts()).filter((p) => `${p.name} ${p.category}`.toLowerCase().includes(q.toLowerCase()));
  return (
    <AdminShell title="Products" demo={demo} error={error} saved={saved}>
      <div className="mb-4 flex flex-wrap gap-3">
        <form className="flex-1"><input name="q" defaultValue={q} aria-label="Search products" placeholder="Search products" className="field mt-0" /></form>
        <Link href="/admin/products/new" className="btn btn-dark">Add product</Link>
      </div>
      <div className="panel overflow-x-auto">
        <table className="w-full min-w-[40rem] text-left text-sm">
          <thead className="text-neutral-500"><tr><th className="py-2">Product</th><th>Condition</th><th>Price</th><th>Discount</th><th>Availability</th></tr></thead>
          <tbody className="divide-y">
            {products.map((p) => (
              <tr key={p.id}>
                <td className="py-2"><Link href={`/admin/products/${p.id}`} className="font-medium underline">{p.name}</Link></td>
                <td className="capitalize">{p.condition}</td><td>{formatTTD(salePrice(p))}</td><td>{p.discountPercent}%</td><td>{availabilityLabel(p)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </AdminShell>
  );
}
