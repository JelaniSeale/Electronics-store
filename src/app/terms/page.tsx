import type { Metadata } from "next";
import InfoPage from "@/components/InfoPage";

export const metadata: Metadata = { title: "Terms and conditions" };

export default function Terms() {
  return (
    <InfoPage title="Terms and conditions" draft>
      <h2>Orders</h2><p>An order is a request to buy. It is accepted when we confirm it. We may cancel an order if an item is unavailable or a price is listed in error, and will refund any amount paid.</p>
      <h2>Prices</h2><p>All prices are in Trinidad and Tobago dollars. Delivery fees are shown before you order.</p>
      <h2>Product condition</h2><p>Each listing states whether the product is new, used or refurbished.</p>
      <h2>Returns and warranty</h2><p>The store owner needs to add the returns period and warranty terms here.</p>
    </InfoPage>
  );
}
