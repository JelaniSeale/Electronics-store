import Link from "next/link";
import { categories, type Settings } from "@/lib/types";

const help = [["/track-order", "Track order"], ["/delivery", "Delivery"], ["/faq", "FAQ"], ["/contact", "Contact"]];
const company = [["/about", "About"], ["/privacy", "Privacy policy"], ["/terms", "Terms and conditions"], ["/account", "My account"]];

export default function Footer({ settings: s }: { settings: Settings }) {
  const socials = Object.entries(s.social).filter(([, url]) => url.startsWith("https://"));
  const column = (title: string, items: string[][]) => (
    <div>
      <h2 className="mb-3 text-sm font-semibold text-white">{title}</h2>
      <ul className="space-y-2">{items.map(([href, label]) => <li key={href}><Link href={href} className="hover:text-white">{label}</Link></li>)}</ul>
    </div>
  );
  return (
    <footer className="mt-20 bg-neutral-950 py-12 text-sm text-neutral-400">
      <div className="wrap grid grid-cols-2 gap-8 md:grid-cols-4">
        <div className="col-span-2 space-y-2 md:col-span-1">
          <p className="text-lg font-bold text-white">{s.storeName}</p>
          <p>Electronics and gaming in Trinidad and Tobago.</p>
          {s.phone && <p><a href={`tel:${s.phone.replace(/[^\d+]/g, "")}`}>{s.phone}</a></p>}
          {s.email && <p><a href={`mailto:${s.email}`}>{s.email}</a></p>}
          {s.address && <p>{s.address}</p>}
          {socials.length > 0 && (
            <p className="flex flex-wrap gap-3 capitalize">{socials.map(([k, url]) => <a key={k} href={url} target="_blank" rel="noopener noreferrer" className="hover:text-white">{k}</a>)}</p>
          )}
        </div>
        {column("Shop", [...categories.map((c) => [c.path, c.name]), ["/deals", "Deals"]])}
        {column("Help", help)}
        {column("Company", company)}
      </div>
      <p className="wrap mt-10 border-t border-neutral-800 pt-6">© {new Date().getFullYear()} {s.storeName}. All prices in TT$.</p>
    </footer>
  );
}
