import type { MetadataRoute } from "next";
import { getProducts } from "@/lib/catalog";
import { siteUrl } from "@/lib/config";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const pages = ["", "/consoles", "/phones", "/gaming-pcs", "/games", "/electronics", "/deals", "/about", "/contact", "/faq", "/delivery"];
  const products = await getProducts();
  return [...pages, ...products.map((p) => `/product/${p.slug}`)].map((path) => ({ url: `${siteUrl}${path}` }));
}
