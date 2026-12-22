import type { Metadata } from "next";
import WishlistView from "@/components/products/WishlistView";
import { getProducts } from "@/lib/catalog";

export const metadata: Metadata = { title: "Wishlist" };

export default async function Wishlist() {
  return (
    <div className="wrap py-10">
      <h1 className="heading">Wishlist</h1>
      <WishlistView products={await getProducts()} />
    </div>
  );
}
