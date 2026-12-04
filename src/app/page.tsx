import React from "react";
import { getCatalogProducts } from "@/lib/catalog";
import { HomeClient } from "@/components/home/HomeClient";

export const dynamic = "force-dynamic";

export default function HomePage() {
  const all = getCatalogProducts();
  const bestsellers = all.filter((p) => p.is_bestseller);
  const newArrivals = all.filter((p) => p.is_new);

  return (
    <HomeClient
      bestsellers={bestsellers.length ? bestsellers : all.slice(0, 4)}
      newArrivals={newArrivals.length ? newArrivals : all.slice(0, 6)}
    />
  );
}
