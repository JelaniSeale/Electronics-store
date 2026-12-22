import type { Metadata } from "next";
import Link from "next/link";
import AdminShell from "@/components/admin/AdminShell";
import { requireAdmin } from "@/lib/auth";
import { formatDate, formatTTD } from "@/lib/format";
import { getAllOrders } from "@/lib/orders";

export const metadata: Metadata = { title: "Admin: orders", robots: { index: false } };

export default async function AdminOrders() {
  const { demo } = await requireAdmin();
  const orders = await getAllOrders(demo);
  return (
    <AdminShell title="Orders" demo={demo}>
      <div className="panel overflow-x-auto">
        <table className="w-full min-w-[40rem] text-left text-sm">
          <thead className="text-neutral-500"><tr><th className="py-2">Order</th><th>Date</th><th>Customer</th><th>Total</th><th>Payment</th><th>Status</th></tr></thead>
          <tbody className="divide-y">
            {orders.map((o) => (
              <tr key={o.id}>
                <td className="py-2"><Link href={`/admin/orders/${o.id}`} className="font-medium underline">{o.order_number}</Link>{o.is_test && " (test)"}</td>
                <td>{formatDate(o.created_at)}</td><td>{o.full_name}</td><td>{formatTTD(o.total_cents)}</td><td className="capitalize">{o.payment_status}</td><td className="capitalize">{o.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
        {!orders.length && <p className="py-4 text-neutral-500">No orders yet.</p>}
      </div>
    </AdminShell>
  );
}
