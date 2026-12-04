import { NextRequest, NextResponse } from "next/server";
import { getCatalogProducts } from "@/lib/catalog";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const category = searchParams.get("category");
  const type = searchParams.get("type");
  const q = searchParams.get("q")?.trim().toLowerCase();
  const theme = searchParams.get("theme")?.trim().toLowerCase();
  const minPrice = Number(searchParams.get("minPrice") || 0);
  const maxPrice = Number(searchParams.get("maxPrice") || 999999);
  const sort = searchParams.get("sort") || "popular";

  let products = getCatalogProducts();

  if (category && category !== "All") {
    products = products.filter((p) => p.category.toLowerCase() === category.toLowerCase());
  }
  if (type && type !== "all") {
    products = products.filter((p) => p.product_type === type || p.product_type === "both");
  }
  if (theme) {
    products = products.filter(
      (p) =>
        p.theme_colors.some((c) => c.toLowerCase().includes(theme)) ||
        p.tags.some((t) => t.toLowerCase().includes(theme))
    );
  }
  if (q) {
    products = products.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.subtitle.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.tags.some((t) => t.toLowerCase().includes(q))
    );
  }

  products = products.filter((p) => {
    const lowest = Math.min(...p.variants.map((v) => v.price_inr), p.base_price_inr);
    return lowest >= minPrice && lowest <= maxPrice;
  });

  if (sort === "price_asc") {
    products.sort((a, b) => a.base_price_inr - b.base_price_inr);
  } else if (sort === "price_desc") {
    products.sort((a, b) => b.base_price_inr - a.base_price_inr);
  } else if (sort === "new") {
    products.sort((a, b) => Number(b.is_new) - Number(a.is_new));
  } else {
    products.sort((a, b) => Number(b.is_bestseller) - Number(a.is_bestseller));
  }

  return NextResponse.json({ products });
}
