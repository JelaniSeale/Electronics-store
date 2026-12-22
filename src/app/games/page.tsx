import type { Metadata } from "next";
import CategoryPage from "@/components/products/CategoryPage";

export const metadata: Metadata = { title: "Games", description: "Shop Games in Trinidad and Tobago. Prices in TT$." };

export default function Page() {
  return <CategoryPage slug="games" />;
}
