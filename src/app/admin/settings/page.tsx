import type { Metadata } from "next";
import AdminShell from "@/components/admin/AdminShell";
import { requireAdmin } from "@/lib/auth";
import { getSettings } from "@/lib/catalog";
import { saveSettings } from "../actions";

export const metadata: Metadata = { title: "Admin: settings", robots: { index: false } };

export default async function AdminSettings({ searchParams }: { searchParams: Promise<{ error?: string; saved?: string }> }) {
  const { demo } = await requireAdmin();
  const { error, saved } = await searchParams;
  const s = await getSettings();
  const input = (name: string, title: string, value: string) => <label className="label">{title}<input name={name} defaultValue={value} className="field" /></label>;
  const check = (name: string, title: string, on: boolean) => (
    <label className="flex items-center gap-2 text-sm"><input type="checkbox" name={name} defaultChecked={on} className="size-4 accent-neutral-900" />{title}</label>
  );
  const rows = [...s.delivery, ...Array.from({ length: Math.max(0, 6 - s.delivery.length) }, () => null)].slice(0, 8);
  return (
    <AdminShell title="Settings" demo={demo} error={error} saved={saved}>
      <form action={saveSettings} className="space-y-5">
        <section className="panel grid gap-3 sm:grid-cols-2">
          <h2 className="font-semibold sm:col-span-2">Store</h2>
          {input("storeName", "Store name", s.storeName)}
          {input("phone", "Phone", s.phone)}
          {input("email", "Email", s.email)}
          {input("address", "Address", s.address)}
          {Object.entries(s.social).map(([k, v]) => <div key={k} className="capitalize">{input(k, `${k} link (https://)`, v)}</div>)}
          {check("vatRegistered", "Business is VAT registered (show VAT note)", s.vatRegistered)}
        </section>
        <section className="panel space-y-3">
          <h2 className="font-semibold">Delivery options and fees</h2>
          <p className="text-sm text-neutral-500">Clear a name to remove that option. The option with the ID “pickup” needs no address.</p>
          {rows.map((d, i) => (
            <div key={d?.id ?? i} className="grid items-end gap-3 sm:grid-cols-[1fr_8rem_6rem]">
              <input type="hidden" name={`d_id_${i}`} value={d?.id ?? ""} />
              {input(`d_label_${i}`, "Name", d?.label ?? "")}
              <label className="label">Fee (TT$)<input name={`d_fee_${i}`} type="number" min="0" step="0.01" defaultValue={d ? d.feeCents / 100 : ""} className="field" /></label>
              {check(`d_on_${i}`, "On", d?.enabled ?? false)}
            </div>
          ))}
        </section>
        <section className="panel space-y-3">
          <h2 className="font-semibold">Payment methods</h2>
          {check("card", "Card (test mode until a provider is connected)", s.payments.card)}
          {check("bank", "Bank transfer", s.payments.bank)}
          {check("cod", "Cash on delivery or pickup", s.payments.cod)}
          <label className="label">Bank transfer instructions<textarea name="bankInstructions" rows={3} defaultValue={s.payments.bankInstructions} className="field" /></label>
        </section>
        <button className="btn btn-dark" disabled={demo}>Save settings</button>
      </form>
    </AdminShell>
  );
}
