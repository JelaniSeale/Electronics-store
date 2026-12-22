import type { Metadata } from "next";
import Catalogue from "@/components/products/Catalogue";
import { getProducts } from "@/lib/catalog";

export const metadata: Metadata = { title: "All products" };

export default async function Search({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  const q = String((await searchParams).q ?? "").slice(0, 100);
  return (
    <div className="wrap py-10">
      <h1 className="heading">{q ? `Results for “${q}”` : "All products"}</h1>
      <Catalogue key={q} products={await getProducts()} initialQuery={q} />
    </div>
  );
}
