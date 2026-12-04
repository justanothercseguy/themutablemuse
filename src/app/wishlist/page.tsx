"use client";

import React from "react";
import Link from "next/link";
import { Heart, Sparkles } from "lucide-react";
import { useStore } from "@/components/providers/StoreProvider";
import { ProductCard } from "@/components/shop/ProductCard";
import { getCatalogProducts } from "@/lib/catalog";

export default function WishlistPage() {
  const { wishlist } = useStore();

  const allProducts = getCatalogProducts();

  const savedProducts = allProducts.filter((p) => wishlist.includes(p.id));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-8 py-12 space-y-8">
      <div className="pill-card p-6 sm:p-10 text-center">
        <p className="font-label text-xs uppercase tracking-[0.26em] text-creamIvory">
          Saved in Your Keepsake Drawer
        </p>
        <h1 className="font-script text-5xl sm:text-6xl foil-text-light mt-1 flex items-center justify-center gap-3">
          <Heart className="w-8 h-8 fill-creamIvory text-creamIvory" />
          My Wishlist
        </h1>
      </div>

      {savedProducts.length === 0 ? (
        <div className="cream-plate p-12 text-center max-w-xl mx-auto space-y-4">
          <Sparkles className="w-10 h-10 text-rustRed mx-auto" />
          <h2 className="font-display text-2xl font-bold text-inkPlum">Your wishlist is empty</h2>
          <p className="text-inkPlum/80">
            Tap the heart on any creation in the boutique to keep your favorites close!
          </p>
          <Link
            href="/shop"
            className="inline-block foil-border-btn px-7 py-3 rounded-full font-label text-xs uppercase tracking-[0.2em]"
          >
            Explore the Studio
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {savedProducts.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}
    </div>
  );
}
