import type { Metadata } from "next";
import CheckoutForm from "@/components/checkout/CheckoutForm";
import { getProducts, getSettings } from "@/lib/catalog";

export const metadata: Metadata = { title: "Checkout", robots: { index: false } };

export default async function Checkout() {
  const [products, settings] = await Promise.all([getProducts(), getSettings()]);
  return (
    <div className="wrap py-10">
      <h1 className="heading">Checkout</h1>
      <CheckoutForm products={products} settings={settings} />
    </div>
  );
}
