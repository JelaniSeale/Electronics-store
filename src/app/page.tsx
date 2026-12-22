/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { BadgeCheck, CreditCard, Gamepad2, MapPin, MonitorSmartphone, PcCase, Disc3, Smartphone, Cable, Truck } from "lucide-react";
import ProductGrid from "@/components/products/ProductGrid";
import { getProducts } from "@/lib/catalog";
import { categories, type Product } from "@/lib/types";

const icons = { consoles: Gamepad2, phones: Smartphone, "gaming-pcs": PcCase, games: Disc3, electronics: Cable };

function Section({ title, href, products }: { title: string; href: string; products: Product[] }) {
  if (!products.length) return null;
  return (
    <section className="wrap mt-16">
      <div className="mb-5 flex items-end justify-between gap-3">
        <h2 className="heading">{title}</h2>
        <Link href={href} className="whitespace-nowrap text-sm font-semibold underline underline-offset-4">View all</Link>
      </div>
      <ProductGrid products={products.slice(0, 4)} />
    </section>
  );
}

function Showcase({ title, text, href, cta, image, alt }: { title: string; text: string; href: string; cta: string; image: string; alt: string }) {
  return (
    <section className="wrap mt-16">
      <div className="grid overflow-hidden rounded-3xl bg-neutral-950 text-white md:grid-cols-2">
        <div className="self-center p-8 sm:p-12">
          <h2 className="heading">{title}</h2>
          <p className="mt-3 text-neutral-400">{text}</p>
          <Link href={href} className="btn btn-light mt-6">{cta}</Link>
        </div>
        <img src={image} alt={alt} className="h-64 w-full object-cover md:h-96" />
      </div>
    </section>
  );
}

export default async function Home() {
  const all = (await getProducts()).filter((p) => p.available);
  const bySales = all.filter((p) => p.unitsSold > 0).sort((a, b) => b.unitsSold - a.unitsSold);
  const deals = all.filter((p) => p.discountPercent > 0).sort((a, b) => b.discountPercent - a.discountPercent);
  const maxOff = deals[0]?.discountPercent ?? 0;
  const inCategory = (slug: string) => all.filter((p) => p.category === slug).sort((a, b) => Number(b.featured) - Number(a.featured));

  return (
    <>
      <section className="bg-neutral-950 text-white">
        <div className="wrap grid items-center gap-8 py-12 lg:grid-cols-2 lg:py-20">
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-neutral-400">Trinidad and Tobago</p>
            <h1 className="mt-3 text-4xl font-semibold leading-tight tracking-tight sm:text-6xl">Play harder.<br />Connect smarter.</h1>
            <p className="mt-4 max-w-md text-neutral-400">Gaming PCs, consoles, smartphones and accessories, priced in TT$.</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link href="/gaming-pcs" className="btn btn-light">Shop gaming PCs</Link>
              <Link href="/deals" className="btn border border-neutral-600 hover:border-white">See the deals</Link>
            </div>
          </div>
          <img src="/images/hero.svg" alt="Illustration of a gaming monitor, PC tower, keyboard and mouse" className="w-full" fetchPriority="high" />
        </div>
      </section>

      <nav aria-label="Categories" className="wrap mt-10 grid grid-cols-2 gap-3 sm:grid-cols-5">
        {categories.map((c) => {
          const Icon = icons[c.slug] ?? MonitorSmartphone;
          return (
            <Link key={c.slug} href={c.path} className="rounded-2xl bg-neutral-100 p-5 transition hover:bg-neutral-200">
              <Icon className="size-8" strokeWidth={1.25} />
              <span className="mt-4 block font-semibold">{c.name}</span>
              <span className="text-xs text-neutral-500">{c.blurb}</span>
            </Link>
          );
        })}
      </nav>

      <Section title="Featured" href="/search" products={all.filter((p) => p.featured)} />
      <Section title={bySales.length ? "Best sellers" : "Popular picks"} href="/search" products={bySales.length ? bySales : all.filter((p) => p.popular)} />

      {maxOff > 0 && (
        <section className="wrap mt-16">
          <div className="flex flex-col items-start justify-between gap-4 rounded-3xl border border-neutral-200 bg-neutral-100 p-8 sm:flex-row sm:items-center">
            <div>
              <h2 className="heading">Up to {maxOff}% off</h2>
              <p className="mt-1 text-neutral-600">On selected products, while stock lasts.</p>
            </div>
            <Link href="/deals" className="btn btn-dark">Shop deals</Link>
          </div>
        </section>
      )}
      <Section title="Special offers" href="/deals" products={deals} />
      <Section title="New arrivals" href="/search" products={all.filter((p) => p.isNew)} />

      <Showcase title="Built to game" text="From budget builds to enthusiast towers, with every part listed." href="/gaming-pcs" cta="Explore builds" image="/images/setup.svg" alt="Illustration of a gaming desk setup" />
      <Section title="Gaming PCs" href="/gaming-pcs" products={inCategory("gaming-pcs")} />
      <Section title="Smartphones" href="/phones" products={inCategory("phones")} />
      <Showcase title="Console season" text="PlayStation, Xbox and Nintendo, new and pre-owned, clearly labelled." href="/consoles" cta="Shop consoles" image="/images/hero.svg" alt="Illustration of gaming hardware" />
      <Section title="Consoles" href="/consoles" products={inCategory("consoles")} />

      <section className="wrap mt-20" aria-label="Why shop with us">
        <h2 className="heading mb-5">Shop with confidence</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            [BadgeCheck, "Condition stated", "Every listing says whether it is new, used or refurbished."],
            [CreditCard, "Clear pricing", "TT$ prices, with original price and saving shown on deals."],
            [Truck, "Delivery or pickup", "Choose your area at checkout and see the fee before ordering."],
            [MapPin, "Local business", "Serving customers in Trinidad and Tobago."],
          ].map(([Icon, title, text]) => {
            const I = Icon as typeof Truck;
            return (
              <div key={title as string} className="panel">
                <I className="size-6" />
                <h3 className="mt-3 font-semibold">{title as string}</h3>
                <p className="mt-1 text-sm text-neutral-500">{text as string}</p>
              </div>
            );
          })}
        </div>
        <p className="mt-4 text-sm"><Link href="/delivery" className="underline">Delivery areas and fees</Link></p>
      </section>
    </>
  );
}
