import type { Metadata } from "next";
import CartView from "@/components/cart/CartView";
import { getProducts, getSettings } from "@/lib/catalog";

export const metadata: Metadata = { title: "Cart" };

export default async function Cart() {
  const [products, settings] = await Promise.all([getProducts(), getSettings()]);
  return (
    <div className="wrap py-10">
      <h1 className="heading">Your cart</h1>
      <CartView products={products} delivery={settings.delivery.filter((d) => d.enabled)} />
    </div>
  );
}
