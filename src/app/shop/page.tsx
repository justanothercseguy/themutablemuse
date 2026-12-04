import React from "react";
import { getCatalogProducts } from "@/lib/catalog";
import { ShopClient } from "@/components/shop/ShopClient";

export const dynamic = "force-dynamic";

export default async function ShopPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string; type?: string; q?: string }>;
}) {
  const sp = await searchParams;
  const products = getCatalogProducts();

  return (
    <ShopClient
      initialProducts={products}
      initialCategory={sp.category || "All"}
      initialType={sp.type || "all"}
      initialQuery={sp.q || ""}
    />
  );
}
