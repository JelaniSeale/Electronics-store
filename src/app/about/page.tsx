import type { Metadata } from "next";
import InfoPage from "@/components/InfoPage";
import { getSettings } from "@/lib/catalog";

export const metadata: Metadata = { title: "About" };

export default async function About() {
  const { storeName } = await getSettings();
  return (
    <InfoPage title={`About ${storeName}`} draft>
      <p>{storeName} is an electronics and gaming retailer serving Trinidad and Tobago.</p>
      <p>We sell consoles, smartphones, gaming PCs, games and accessories. Every listing states whether an item is new, used or refurbished.</p>
    </InfoPage>
  );
}
