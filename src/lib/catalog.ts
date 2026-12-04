import { SEED_PRODUCTS, SEED_REVIEWS } from "./catalog-data";
import type { Product, Review } from "@/types";

export function getCatalogProducts(): Product[] {
  return SEED_PRODUCTS.filter((p) => p.is_visible).map((p) => {
    const reviews = SEED_REVIEWS.filter((r) => r.product_id === p.id);
    const avg = reviews.length
      ? Number((reviews.reduce((s, r) => s + r.rating, 0) / reviews.length).toFixed(1))
      : 5.0;
    return {
      ...p,
      created_at: "2026-12-01T00:00:00.000Z",
      avg_rating: avg,
      review_count: reviews.length,
    };
  });
}

export function getCatalogProductBySlug(slug: string): Product | null {
  return getCatalogProducts().find((p) => p.slug === slug) || null;
}

export function getCatalogProductReviews(productId: string): Review[] {
  return SEED_REVIEWS.filter((r) => r.product_id === productId).map((r) => ({
    ...r,
    created_at: "2026-12-01T00:00:00.000Z",
  }));
}
