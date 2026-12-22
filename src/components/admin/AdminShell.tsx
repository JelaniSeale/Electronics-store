import Link from "next/link";

const links = [["/admin", "Overview"], ["/admin/products", "Products"], ["/admin/orders", "Orders"], ["/admin/settings", "Settings"]];

export default function AdminShell({ title, demo, error, saved, children }: { title: string; demo: boolean; error?: string; saved?: string; children: React.ReactNode }) {
  return (
    <div className="wrap py-8">
      <nav aria-label="Admin" className="mb-6 flex gap-1 overflow-x-auto border-b pb-3 text-sm font-medium">
        {links.map(([href, label]) => <Link key={href} href={href} className="rounded-full px-4 py-2 hover:bg-neutral-100">{label}</Link>)}
      </nav>
      <h1 className="heading mb-4">{title}</h1>
      {demo && <p className="mb-4 rounded-xl bg-amber-100 p-3 text-sm">Read-only preview with sample data. Connect Supabase to protect this area and save changes.</p>}
      {error && <p role="alert" className="mb-4 rounded-xl bg-red-50 p-3 text-sm text-red-800">{error}</p>}
      {saved && <p role="status" className="mb-4 rounded-xl bg-emerald-50 p-3 text-sm text-emerald-800">Saved.</p>}
      {children}
    </div>
  );
}
