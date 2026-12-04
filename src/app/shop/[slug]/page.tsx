import React from "react";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import {
  getCatalogProductBySlug,
  getCatalogProductReviews,
  getCatalogProducts,
} from "@/lib/catalog";
import { ProductDetailClient } from "@/components/shop/ProductDetailClient";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getCatalogProductBySlug(slug);
  if (!product) return { title: "Creation Not Found" };
  return {
    title: product.title,
    description: product.subtitle || product.description.slice(0, 140),
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getCatalogProductBySlug(slug);
  if (!product) notFound();

  const reviews = getCatalogProductReviews(product.id);
  const related = getCatalogProducts()
    .filter((p) => p.id !== product.id && (p.category === product.category || p.is_bestseller))
    .slice(0, 4);

  return <ProductDetailClient product={product} initialReviews={reviews} related={related} />;
}
