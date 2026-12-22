import type { Settings } from "./types";

export const isSupabaseConfigured = Boolean(
  process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
);

export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

/** Used until the owner saves settings in the admin. Delivery fees are placeholders. */
export const defaultSettings: Settings = {
  storeName: process.env.NEXT_PUBLIC_STORE_NAME || "[STORE NAME]",
  phone: "",
  email: "",
  address: "",
  social: { facebook: "", instagram: "", tiktok: "", whatsapp: "" },
  delivery: [
    { id: "pickup", label: "In-store pickup", feeCents: 0, enabled: true },
    { id: "east-west", label: "East-West Corridor delivery", feeCents: 5000, enabled: true },
    { id: "central-south", label: "Central and South Trinidad delivery", feeCents: 7000, enabled: true },
    { id: "tobago", label: "Tobago delivery", feeCents: 12000, enabled: true },
  ],
  payments: { card: true, bank: false, cod: true, bankInstructions: "" },
  vatRegistered: false,
};
