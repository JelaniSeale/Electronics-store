import type { Metadata } from "next";
import { notFound } from "next/navigation";
import AdminShell from "@/components/admin/AdminShell";
import Receipt from "@/components/checkout/Receipt";
import { requireAdmin } from "@/lib/auth";
import { getAllOrders } from "@/lib/orders";
import { orderStatuses } from "@/lib/types";
import { markPaid, updateOrderStatus } from "../../actions";

export const metadata: Metadata = { title: "Admin: order", robots: { index: false } };

type Props = { params: Promise<{ id: string }>; searchParams: Promise<{ error?: string }> };

export default async function AdminOrder({ params, searchParams }: Props) {
  const { demo } = await requireAdmin();
  const { id } = await params;
  const { error } = await searchParams;
  const order = (await getAllOrders(demo)).find((o) => o.id === id);
  if (!order) notFound();
  const final = order.status === "cancelled" || order.status === "delivered";
  return (
    <AdminShell title={order.order_number} demo={demo} error={error}>
      <div className="flex flex-wrap items-end gap-6">
        {!final && (
          <form action={updateOrderStatus} className="flex items-end gap-2">
            <input type="hidden" name="id" value={order.id} />
            <label className="label">Order status<select name="status" defaultValue={order.status} className="field capitalize">{orderStatuses.map((s) => <option key={s} value={s}>{s}</option>)}</select></label>
            <button className="btn btn-dark">Update</button>
          </form>
        )}
        {!order.is_test && order.payment_status === "unpaid" && order.status !== "cancelled" && (
          <form action={markPaid} className="flex items-end gap-2">
            <input type="hidden" name="id" value={order.id} />
            <label className="label">Receipt or transfer reference<input name="reference" className="field" /></label>
            <button className="btn btn-light">Mark as paid</button>
          </form>
        )}
      </div>
      <p className="mt-2 text-xs text-neutral-500">Cancelled returns items to stock. Cancelled and delivered are final.</p>
      <Receipt order={order} />
    </AdminShell>
  );
}
