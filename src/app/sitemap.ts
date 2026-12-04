import type { MetadataRoute } from "next";
import { getCatalogProducts } from "@/lib/catalog";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl =
    process.env.NEXT_PUBLIC_SITE_URL ||
    (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : "http://localhost:3000");
  const staticPages = ["", "/shop", "/faq", "/contact", "/policies/terms"].map((p) => ({
    url: `${baseUrl}${p}`,
    lastModified: new Date(),
  }));

  const productPages = getCatalogProducts().map((p) => ({
    url: `${baseUrl}/shop/${p.slug}`,
    lastModified: new Date(p.created_at),
  }));

  return [...staticPages, ...productPages];
}
