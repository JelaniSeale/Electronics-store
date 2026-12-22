import type { Metadata } from "next";
import CategoryPage from "@/components/products/CategoryPage";

export const metadata: Metadata = { title: "Smartphones", description: "Shop Smartphones in Trinidad and Tobago. Prices in TT$." };

export default function Page() {
  return <CategoryPage slug="phones" />;
}
