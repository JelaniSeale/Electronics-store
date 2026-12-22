import type { Metadata } from "next";
import CategoryPage from "@/components/products/CategoryPage";

export const metadata: Metadata = { title: "Gaming PCs", description: "Shop Gaming PCs in Trinidad and Tobago. Prices in TT$." };

export default function Page() {
  return <CategoryPage slug="gaming-pcs" />;
}
