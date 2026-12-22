import type { Metadata } from "next";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import StoreProvider from "@/components/StoreProvider";
import { getSettings } from "@/lib/catalog";
import { isSupabaseConfigured, siteUrl } from "@/lib/config";
import "./globals.css";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const { storeName } = await getSettings();
  return {
    metadataBase: new URL(siteUrl),
    title: { default: `${storeName} | Electronics and gaming in Trinidad and Tobago`, template: `%s | ${storeName}` },
    description: "Consoles, smartphones, gaming PCs, games and electronics. Prices in TT$ with delivery in Trinidad and Tobago.",
  };
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const settings = await getSettings();
  return (
    <html lang="en-TT">
      <body>
        <StoreProvider demo={!isSupabaseConfigured}>
          <a href="#main" className="sr-only focus:not-sr-only">Skip to content</a>
          {!isSupabaseConfigured && (
            <p className="bg-amber-100 px-4 py-1.5 text-center text-xs font-medium text-amber-900">
              Demo mode: sample prices and stock. Orders are not saved and no payment is taken.
            </p>
          )}
          <Header name={settings.storeName} />
          <main id="main" className="min-h-[60vh]">{children}</main>
          <Footer settings={settings} />
        </StoreProvider>
      </body>
    </html>
  );
}
