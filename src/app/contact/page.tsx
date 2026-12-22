import type { Metadata } from "next";
import InfoPage from "@/components/InfoPage";
import { getSettings } from "@/lib/catalog";

export const metadata: Metadata = { title: "Contact" };

export default async function Contact() {
  const s = await getSettings();
  const wa = s.social.whatsapp.startsWith("https://") ? s.social.whatsapp : "";
  return (
    <InfoPage title="Contact us">
      {!s.phone && !s.email && !s.address && !wa && <p>Contact details have not been added yet. The owner can add them in Admin, then Settings.</p>}
      {s.phone && <p>Phone: <a className="underline" href={`tel:${s.phone.replace(/[^\d+]/g, "")}`}>{s.phone}</a></p>}
      {s.email && <p>Email: <a className="underline" href={`mailto:${s.email}`}>{s.email}</a></p>}
      {s.address && <p>Address: {s.address}</p>}
      {wa && <p><a className="btn btn-dark" href={wa} target="_blank" rel="noopener noreferrer">Message us on WhatsApp</a></p>}
    </InfoPage>
  );
}
