"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Heart, Sparkles, ShoppingBag, Download, Truck } from "lucide-react";
import { useStore } from "@/components/providers/StoreProvider";
import type { Product } from "@/types";

export function ProductCard({ product }: { product: Product }) {
  const { addToCart, wishlist, toggleWishlist, setCartOpen } = useStore();
  const [bursting, setBursting] = useState(false);

  const isWished = wishlist.includes(product.id);
  const defaultVariant = product.variants[0];
  const minPrice = product.variants.length
    ? Math.min(...product.variants.map((v) => v.price_inr))
    : product.base_price_inr;
  const maxPrice = product.variants.length
    ? Math.max(...product.variants.map((v) => v.price_inr))
    : product.base_price_inr;

  const badgeLabel =
    product.product_type === "both"
      ? "Both Available"
      : product.product_type === "digital"
      ? "Instant Download"
      : "Ships to You";

  const handleQuickAdd = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.stopPropagation();
    if (!defaultVariant) return;
    if (defaultVariant.fulfillment_type === "physical" && defaultVariant.stock_qty <= 0) return;

    setBursting(true);
    setTimeout(() => setBursting(false), 650);

    addToCart(
      {
        variant_id: defaultVariant.id,
        product_id: product.id,
        slug: product.slug,
        title: product.title,
        variant_name: defaultVariant.name,
        fulfillment_type: defaultVariant.fulfillment_type,
        unit_price_inr: defaultVariant.price_inr,
        quantity: 1,
        image: product.images[0] || "/images/calendars/2027-pixel-art-calendar.jpg",
        weight_grams: defaultVariant.weight_grams,
        hsn_code: defaultVariant.hsn_code,
      },
      e.currentTarget
    );
    setTimeout(() => setCartOpen(true), 450);
  };

  return (
    <article
      data-cursor="view"
      className="group pill-card p-2.5 sm:p-4 flex flex-col justify-between transition-transform duration-300 hover:-translate-y-1.5 overflow-hidden"
    >
      {/* Metallic Foil Shimmer Sweep on Hover */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 overflow-hidden rounded-[2rem]"
      >
        <div className="w-1/2 h-full bg-gradient-to-r from-transparent via-creamIvory/35 to-transparent -translate-x-full group-hover:animate-shimmerSweep" />
      </div>

      <div>
        {/* Image Frame */}
        <div className="relative rounded-xl sm:rounded-2xl overflow-hidden border-2 border-bronzeDark bg-creamIvory aspect-square sm:aspect-[5/6] flex items-center justify-center p-1 sm:p-1.5">
          <Link href={`/shop/${product.slug}`} className="w-full h-full flex items-center justify-center">
            <img
              src={product.images[0] || "/images/calendars/2027-pixel-art-calendar.jpg"}
              alt={product.title}
              loading="lazy"
              className="w-full h-full object-contain rounded-lg sm:rounded-xl transition-transform duration-500 group-hover:scale-105"
            />
          </Link>

          {/* Top Left Badges */}
          <div className="absolute top-1.5 left-1.5 sm:top-2.5 sm:left-2.5 flex flex-col gap-1 sm:gap-1.5 items-start">
            <span className="px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-full bg-creamIvory/95 border border-bronzeDark font-label text-[8px] sm:text-[9px] uppercase tracking-[0.12em] sm:tracking-[0.16em] font-bold text-rustRed flex items-center gap-1 shadow-sm">
              {product.product_type === "digital" ? (
                <Download className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
              ) : product.product_type === "physical" ? (
                <Truck className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
              ) : (
                <Sparkles className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
              )}
              <span className="hidden sm:inline">{badgeLabel}</span>
              <span className="sm:hidden">{product.product_type === "both" ? "Dig + Print" : badgeLabel}</span>
            </span>
            {product.is_bestseller && (
              <span className="hidden sm:inline-block px-2.5 py-0.5 rounded-full bg-rustRed text-creamIvory font-label text-[9px] uppercase tracking-[0.16em] shadow-sm">
                ✦ Bestseller
              </span>
            )}
            {product.is_new && !product.is_bestseller && (
              <span className="hidden sm:inline-block px-2.5 py-0.5 rounded-full bg-bronzeDark text-creamIvory font-label text-[9px] uppercase tracking-[0.16em] shadow-sm">
                New Drop
              </span>
            )}
          </div>

          {/* Wishlist Heart */}
          <button
            onClick={(e) => {
              e.preventDefault();
              toggleWishlist(product.id);
            }}
            aria-label={isWished ? `Remove ${product.title} from wishlist` : `Add ${product.title} to wishlist`}
            className="absolute top-1.5 right-1.5 sm:top-2.5 sm:right-2.5 stamp-circle w-7 h-7 sm:w-9 sm:h-9 flex items-center justify-center hover:scale-110 transition"
          >
            <Heart className={`w-3.5 h-3.5 sm:w-4 sm:h-4 ${isWished ? "fill-rustRed text-rustRed" : "text-rustRed"}`} />
          </button>

          {/* Quick View Pill on Hover */}
          <Link
            href={`/shop/${product.slug}`}
            className="hidden sm:flex opacity-0 group-hover:opacity-100 transition-opacity absolute bottom-3 left-1/2 -translate-x-1/2 bg-creamIvory/95 border border-bronzeDark px-4 py-1.5 rounded-full font-label text-[10px] uppercase tracking-[0.2em] text-rustRed font-semibold shadow-md whitespace-nowrap"
          >
            Quick View ✦
          </Link>
        </div>

        {/* Details */}
        <div className="mt-2.5 sm:mt-3.5 px-0.5 sm:px-1 text-center">
          <p className="font-label text-[8.5px] sm:text-[10px] uppercase tracking-[0.16em] sm:tracking-[0.22em] text-creamIvory/95">
            {product.category}
          </p>
          <Link href={`/shop/${product.slug}`}>
            <h3 className="font-display text-sm sm:text-xl font-bold text-inkPlum mt-0.5 leading-snug hover:text-creamIvory transition line-clamp-2">
              {product.title}
            </h3>
          </Link>
          <p className="hidden sm:line-clamp-2 text-sm text-inkPlum/85 mt-1 leading-snug">
            {product.subtitle}
          </p>
        </div>
      </div>

      {/* Price + Add to Cart */}
      <div className="mt-2.5 sm:mt-4 pt-2 sm:pt-3 border-t border-creamIvory/45 flex items-center justify-between gap-1.5 sm:gap-2 px-0.5 sm:px-1 relative">
        <div>
          <span className="font-display text-sm sm:text-lg font-bold text-inkPlum">
            {minPrice === 0 && maxPrice === 0
              ? "Free"
              : minPrice === maxPrice
                ? `₹${minPrice}`
                : `₹${minPrice}–₹${maxPrice}`}
          </span>
        </div>

        <button
          onClick={handleQuickAdd}
          className="relative foil-border-btn px-2.5 py-1.5 sm:px-3.5 sm:py-2 rounded-full font-label text-[9px] sm:text-[10px] uppercase tracking-[0.12em] sm:tracking-[0.18em] flex items-center gap-1 sm:gap-1.5"
        >
          <ShoppingBag className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
          Add
          {bursting && (
            <span
              aria-hidden="true"
              className="absolute -top-4 left-1/2 -translate-x-1/2 text-creamIvory text-base animate-ping"
            >
              ✦ ✧ ✦
            </span>
          )}
        </button>
      </div>
    </article>
  );
}
