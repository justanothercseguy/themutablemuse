import { NextResponse } from "next/server";
import {
  getCatalogProductBySlug,
  getCatalogProductReviews,
  getCatalogProducts,
} from "@/lib/catalog";

export async function GET(
  _req: Request,
  context: { params: Promise<{ slug: string }> }
) {
  const { slug } = await context.params;
  const product = getCatalogProductBySlug(slug);
  if (!product) {
    return NextResponse.json({ error: "Treasure not found" }, { status: 404 });
  }
  const reviews = getCatalogProductReviews(product.id);
  const related = getCatalogProducts()
    .filter((p) => p.id !== product.id && (p.category === product.category || p.is_bestseller))
    .slice(0, 4);

  return NextResponse.json({ product, reviews, related });
}
