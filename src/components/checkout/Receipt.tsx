import { formatDate, formatTTD } from "@/lib/format";
import { paymentLabels, type Order } from "@/lib/types";

export const paymentStatusText = {
  unpaid: "Not paid yet",
  paid: "Paid",
  simulated: "TEST ONLY: simulated, no money taken",
} as const;

export default function Receipt({ order: o }: { order: Order }) {
  return (
    <div className="mt-6 space-y-4">
      {o.is_test && <p className="rounded-xl bg-amber-100 p-4 text-sm font-medium text-amber-900">This was a test card order. No payment was made and it will not be fulfilled as a paid order.</p>}
      <dl className="panel grid gap-3 text-sm sm:grid-cols-2">
        {[
          ["Order reference", o.order_number],
          ["Date", formatDate(o.created_at)],
          ["Order status", o.status],
          ["Payment", `${paymentLabels[o.payment_method]}: ${paymentStatusText[o.payment_status]}`],
          ["Customer", `${o.full_name}, ${o.email}, ${o.phone}`],
          ["Delivery", [o.delivery_label, o.address, o.city].filter(Boolean).join(", ")],
          ...(o.notes ? [["Notes", o.notes]] : []),
        ].map(([k, v]) => <div key={k}><dt className="text-neutral-500">{k}</dt><dd className="font-medium first-letter:uppercase">{v}</dd></div>)}
      </dl>
      <div className="panel text-sm">
        <ul className="divide-y">
          {o.order_items.map((i) => (
            <li key={i.name} className="flex justify-between gap-3 py-2"><span>{i.quantity} × {i.name}</span><span>{formatTTD(i.unit_cents * i.quantity)}</span></li>
          ))}
        </ul>
        <div className="mt-3 space-y-1 border-t pt-3">
          <p className="flex justify-between"><span>Subtotal</span><span>{formatTTD(o.subtotal_cents)}</span></p>
          <p className="flex justify-between"><span>Delivery</span><span>{formatTTD(o.delivery_cents)}</span></p>
          <p className="flex justify-between text-base font-semibold"><span>Total</span><span>{formatTTD(o.total_cents)}</span></p>
        </div>
      </div>
    </div>
  );
}
