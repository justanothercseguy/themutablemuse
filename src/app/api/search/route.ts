import { NextRequest, NextResponse } from "next/server";
import { getCatalogProducts } from "@/lib/catalog";

export async function GET(req: NextRequest) {
  const q = new URL(req.url).searchParams.get("q")?.trim().toLowerCase() || "";
  if (!q) {
    return NextResponse.json({ suggestions: [] });
  }
  const matches = getCatalogProducts()
    .filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.tags.some((t) => t.toLowerCase().includes(q))
    )
    .slice(0, 6)
    .map((p) => ({
      id: p.id,
      slug: p.slug,
      title: p.title,
      category: p.category,
      product_type: p.product_type,
      base_price_inr: p.base_price_inr,
      image: p.images[0] || "/images/calendars/2027-pixel-art-calendar.jpg",
    }));

  return NextResponse.json({ suggestions: matches });
}
