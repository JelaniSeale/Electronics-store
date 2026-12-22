import type { Metadata } from "next";
import InfoPage from "@/components/InfoPage";

export const metadata: Metadata = { title: "FAQ" };

const faqs = [
  ["What do new, used and refurbished mean?", "New items are unused. Used items are pre-owned. Refurbished items are pre-owned and have been checked or repaired before resale."],
  ["Can I pay by card?", "Online card payment is not live yet. The card form on checkout is a test only, and no money is taken."],
  ["Do you deliver to Tobago?", "Delivery areas and fees are listed on the delivery page and at checkout."],
  ["Why does an item say availability to be confirmed?", "We have not yet confirmed stock for it. Contact us before ordering."],
  ["How do I check my order?", "Use Track order with your order reference and email address."],
];

export default function Faq() {
  return (
    <InfoPage title="Frequently asked questions">
      {faqs.map(([q, a]) => <details key={q} className="rounded-xl border p-4"><summary className="cursor-pointer font-medium">{q}</summary><p className="mt-2">{a}</p></details>)}
    </InfoPage>
  );
}
