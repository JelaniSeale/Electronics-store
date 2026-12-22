import type { Metadata } from "next";
import InfoPage from "@/components/InfoPage";
import { getSettings } from "@/lib/catalog";
import { formatTTD } from "@/lib/format";

export const metadata: Metadata = { title: "Delivery information" };

export default async function Delivery() {
  const { delivery } = await getSettings();
  return (
    <InfoPage title="Delivery information" draft>
      <ul className="divide-y rounded-2xl border">
        {delivery.filter((d) => d.enabled).map((d) => <li key={d.id} className="flex justify-between p-4"><span>{d.label}</span><strong>{d.feeCents ? formatTTD(d.feeCents) : "Free"}</strong></li>)}
      </ul>
      <p>We will contact you on the number you give to arrange a delivery or pickup time. Delivery timing depends on your area and stock.</p>
    </InfoPage>
  );
}
