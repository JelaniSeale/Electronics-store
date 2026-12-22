import type { Metadata } from "next";
import Catalogue from "@/components/products/Catalogue";
import { getProducts } from "@/lib/catalog";

export const metadata: Metadata = { title: "Deals", description: "Discounted electronics and gaming products in Trinidad and Tobago." };

export default async function Deals() {
  const products = (await getProducts()).filter((p) => p.discountPercent > 0 && p.available);
  return (
    <div className="wrap py-10">
      <h1 className="heading">Deals</h1>
      <p className="mt-2 text-neutral-500">Every discounted product, with the original price and your saving.</p>
      <Catalogue products={products} deals />
    </div>
  );
}
