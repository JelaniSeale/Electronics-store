import type { Metadata } from "next";
import CategoryPage from "@/components/products/CategoryPage";

export const metadata: Metadata = { title: "Electronics and Accessories", description: "Shop Electronics and Accessories in Trinidad and Tobago. Prices in TT$." };

export default function Page() {
  return <CategoryPage slug="electronics" />;
}
