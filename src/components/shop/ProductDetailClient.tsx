"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Heart,
  ShoppingBag,
  Download,
  Truck,
  Star,
  ZoomIn,
  ShieldCheck,
  Copy,
  Check,
  Instagram,
} from "lucide-react";
import { useStore } from "@/components/providers/StoreProvider";
import { ProductCard } from "@/components/shop/ProductCard";
import type { Product, Review } from "@/types";

export function ProductDetailClient({
  product,
  initialReviews,
  related,
}: {
  product: Product;
  initialReviews: Review[];
  related: Product[];
}) {
  const { addToCart, wishlist, toggleWishlist, setCartOpen } = useStore();
  const [activeImage, setActiveImage] = useState(0);
  const [zoomed, setZoomed] = useState(false);
  const [selectedVariantId, setSelectedVariantId] = useState(product.variants[0]?.id || "");
  const [qty, setQty] = useState(1);
  const [addedBurst, setAddedBurst] = useState(false);

  // Reviews state
  const [reviews] = useState<Review[]>(initialReviews);
  const [revName, setRevName] = useState("");
  const [revRating, setRevRating] = useState(5);
  const [revComment, setRevComment] = useState("");
  const [copiedReview, setCopiedReview] = useState(false);

  const selectedVariant =
    product.variants.find((v) => v.id === selectedVariantId) || product.variants[0];

  const isPhysical = selectedVariant?.fulfillment_type === "physical";
  const isSoldOut = Boolean(isPhysical && selectedVariant.stock_qty <= 0);
  const isWished = wishlist.includes(product.id);

  const handleAddToBag = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (!selectedVariant || isSoldOut) return;
    setAddedBurst(true);
    setTimeout(() => setAddedBurst(false), 750);

    addToCart(
      {
        variant_id: selectedVariant.id,
        product_id: product.id,
        slug: product.slug,
        title: product.title,
        variant_name: selectedVariant.name,
        fulfillment_type: selectedVariant.fulfillment_type,
        unit_price_inr: selectedVariant.price_inr,
        quantity: isPhysical ? qty : 1,
        image: product.images[0] || "/images/loyalty-card-front.png",
        weight_grams: selectedVariant.weight_grams,
        hsn_code: selectedVariant.hsn_code,
      },
      e.currentTarget
    );
    setTimeout(() => setCartOpen(true), 450);
  };

  const handleCopyReview = async () => {
    const stars = "★".repeat(revRating) + "☆".repeat(5 - revRating);
    const text = `Hi @themutablemusee! Here's my review for ${product.title}:\nRating: ${stars} (${revRating}/5)\nFrom: ${revName.trim() || "Patron"}\nNote: ${revComment.trim() || "(Write your review note)"}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopiedReview(true);
      setTimeout(() => setCopiedReview(false), 2200);
    } catch {
      // Ignore clipboard failure
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-8 py-10">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="font-label text-xs uppercase tracking-[0.2em] text-rustRed mb-6 flex flex-wrap gap-2">
        <Link href="/" className="hover:underline">Home</Link>
        <span>/</span>
        <Link href="/shop" className="hover:underline">Shop</Link>
        <span>/</span>
        <Link href={`/shop?category=${encodeURIComponent(product.category)}`} className="hover:underline">
          {product.category}
        </Link>
        <span>/</span>
        <span className="text-inkPlum">{product.title}</span>
      </nav>

      {/* Main Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Left: Zoomable Gallery */}
        <div className="lg:col-span-6 space-y-4">
          <div
            onClick={() => setZoomed((z) => !z)}
            className="cream-plate p-3 cursor-zoom-in relative overflow-hidden"
          >
            <img
              src={product.images[activeImage] || product.images[0]}
              alt={product.title}
              className={`w-full h-auto max-h-[640px] object-contain mx-auto rounded-2xl transition-transform duration-500 ${
                zoomed ? "scale-125" : "scale-100"
              }`}
            />
            <span className="absolute bottom-5 right-5 stamp-circle px-3 py-1.5 text-[10px] font-label uppercase tracking-wider flex items-center gap-1">
              <ZoomIn className="w-3.5 h-3.5" />
              {zoomed ? "Reset Zoom" : "Click to Zoom"}
            </span>
          </div>

          {product.images.length > 1 && (
            <div className="flex gap-3 overflow-x-auto pb-1">
              {product.images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => {
                    setActiveImage(i);
                    setZoomed(false);
                  }}
                  className={`w-20 h-24 rounded-2xl overflow-hidden border-2 shrink-0 transition ${
                    activeImage === i ? "border-rustRed scale-105" : "border-bronzeDark/40 opacity-80"
                  }`}
                >
                  <img src={img} alt={`${product.title} view ${i + 1}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right: Configurator & Story */}
        <div className="lg:col-span-6 space-y-6">
          <div className="cream-plate p-6 sm:p-8 space-y-5">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="font-label text-xs uppercase tracking-[0.24em] text-rustRed font-bold">
                  {product.category}
                </p>
                <h1 className="font-display text-3xl sm:text-4xl font-bold text-inkPlum mt-1">
                  {product.title}
                </h1>
                <p className="text-lg italic text-inkPlum/80 mt-1">{product.subtitle}</p>
              </div>
              <button
                onClick={() => toggleWishlist(product.id)}
                aria-label="Toggle wishlist"
                className="stamp-circle w-11 h-11 flex items-center justify-center shrink-0"
              >
                <Heart className={`w-5 h-5 ${isWished ? "fill-rustRed text-rustRed" : ""}`} />
              </button>
            </div>

            {/* Price + Rating */}
            <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-roseDust/50">
              <div>
                <span className="font-display text-3xl font-bold text-rustRed">
                  {(selectedVariant?.price_inr ?? product.base_price_inr) === 0
                    ? "Free"
                    : `₹${selectedVariant?.price_inr ?? product.base_price_inr}`}
                </span>
                {isPhysical && product.id !== "prod-loyalty-card" && (
                  <span className="ml-2 text-xs font-semibold text-rustRed">
                    + Up to ₹69 Shipping
                  </span>
                )}
              </div>
              <div className="flex items-center gap-1.5 text-sm">
                <Star className="w-4 h-4 fill-bronzeLight text-bronzeDark" />
                <span className="font-bold">{product.avg_rating || 5.0}</span>
                <span className="text-inkPlum/70">({reviews.length} reviews)</span>
              </div>
            </div>

            {/* Variant Picker (Digital vs Physical / Sizes / Finishes) */}
            <div className="space-y-2.5">
              <label className="block font-label text-xs uppercase tracking-[0.2em] text-rustRed font-bold">
                Choose Your Edition
              </label>
              <div className="grid grid-cols-1 gap-2.5">
                {product.variants.map((v) => {
                  const selected = v.id === selectedVariant?.id;
                  const vSoldOut = v.fulfillment_type === "physical" && v.stock_qty <= 0;
                  return (
                    <button
                      key={v.id}
                      type="button"
                      onClick={() => {
                        setSelectedVariantId(v.id);
                        setQty(1);
                      }}
                      className={`text-left p-3.5 sm:p-4 rounded-2xl border-2 transition flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 sm:gap-3 ${
                        selected
                          ? "bg-candyPink/55 border-rustRed shadow-sm"
                          : "bg-white/80 border-bronzeDark/40 hover:bg-candyPink/25"
                      }`}
                    >
                      <div>
                        <div className="flex items-center gap-2">
                          {v.fulfillment_type === "digital" ? (
                            <Download className="w-4 h-4 text-rustRed" />
                          ) : (
                            <Truck className="w-4 h-4 text-rustRed" />
                          )}
                          <span className="font-display font-bold text-base text-inkPlum">
                            {v.name}
                          </span>
                        </div>
                        <div className="flex flex-wrap gap-2 mt-1">
                          {Object.entries(v.attributes).map(([k, val]) => (
                            <span
                              key={k}
                              className="text-[11px] px-2 py-0.5 rounded-full bg-creamIvory border border-bronzeDark/30 text-inkPlum/80"
                            >
                              {k}: {val}
                            </span>
                          ))}
                        </div>
                      </div>
                      <div className="text-right shrink-0">
                        <span className="font-display text-lg font-bold text-rustRed">
                          {v.price_inr === 0 ? "Free" : `₹${v.price_inr}`}
                        </span>
                        {vSoldOut && (
                          <span className="block text-[10px] font-label uppercase text-rustRed font-bold">
                            Sold Out
                          </span>
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Qty + Add to Cart */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              {isPhysical && !isSoldOut && (
                <div className="flex items-center gap-2 border-2 border-bronzeDark rounded-full px-3 py-2 bg-white">
                  <button
                    type="button"
                    onClick={() => setQty((q) => Math.max(1, q - 1))}
                    className="w-6 h-6 font-bold text-rustRed"
                    aria-label="Decrease quantity"
                  >
                    -
                  </button>
                  <span className="font-semibold px-2">{qty}</span>
                  <button
                    type="button"
                    onClick={() => setQty((q) => Math.min(selectedVariant.stock_qty, q + 1))}
                    className="w-6 h-6 font-bold text-rustRed"
                    aria-label="Increase quantity"
                  >
                    +
                  </button>
                </div>
              )}

              <button
                type="button"
                disabled={isSoldOut}
                onClick={handleAddToBag}
                className="relative flex-1 foil-border-btn py-3.5 px-6 rounded-full font-label text-xs uppercase tracking-[0.22em] font-semibold flex items-center justify-center gap-2 disabled:opacity-50"
              >
                <ShoppingBag className="w-4 h-4" />
                {isSoldOut
                  ? "Sold Out"
                  : `Add to Parcel Bag — ₹${(selectedVariant?.price_inr ?? 0) * (isPhysical ? qty : 1)}`}
                {addedBurst && (
                  <span className="absolute -top-5 text-rustRed text-lg animate-ping">✦ ✧ ✦</span>
                )}
              </button>
            </div>

            {/* Specs & Description */}
            <div className="space-y-4 pt-4 border-t border-roseDust/50 text-base leading-relaxed">
              <div>
                <h2 className="font-label text-xs uppercase tracking-[0.22em] text-rustRed font-bold mb-1">
                  The Story
                </h2>
                <p>{product.description}</p>
              </div>
              {product.whats_included && (
                <div>
                  <h2 className="font-label text-xs uppercase tracking-[0.22em] text-rustRed font-bold mb-1">
                    What&apos;s Included
                  </h2>
                  <p>{product.whats_included}</p>
                </div>
              )}
              {product.file_specs && (
                <div>
                  <h2 className="font-label text-xs uppercase tracking-[0.22em] text-rustRed font-bold mb-1">
                    Digital File Specs
                  </h2>
                  <p>{product.file_specs}</p>
                </div>
              )}
              {product.physical_specs && (
                <div>
                  <h2 className="font-label text-xs uppercase tracking-[0.22em] text-rustRed font-bold mb-1">
                    Paper, Finish &amp; Sizing
                  </h2>
                  <p>{product.physical_specs}</p>
                </div>
              )}
              {product.license_terms && (
                <p className="text-xs text-inkPlum/75 flex items-center gap-1.5 pt-1">
                  <ShieldCheck className="w-4 h-4 text-bronzeDark shrink-0" />
                  {product.license_terms}
                </p>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Reviews Section */}
      <section className="mt-16 grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-7 space-y-4">
          <h2 className="font-script text-5xl foil-text">Patron Love Notes</h2>
          {reviews.length === 0 ? (
            <div className="cream-plate p-6">
              <p className="italic">Be the first to leave a handwritten note for this piece!</p>
            </div>
          ) : (
            reviews.map((rv) => (
              <div key={rv.id} className="cream-plate p-5 space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="font-display font-bold text-rustRed">{rv.author_name}</span>
                    {rv.is_verified_purchase && (
                      <span className="px-2 py-0.5 rounded-full bg-candyPink text-rustRed font-label text-[9px] uppercase tracking-wider font-bold">
                        ✓ Verified Buyer
                      </span>
                    )}
                  </div>
                  <div className="flex">
                    {Array.from({ length: rv.rating }).map((_, idx) => (
                      <Star key={idx} className="w-3.5 h-3.5 fill-bronzeLight text-bronzeDark" />
                    ))}
                  </div>
                </div>
                <p className="text-base italic">&ldquo;{rv.comment}&rdquo;</p>
              </div>
            ))
          )}
        </div>

        <div className="lg:col-span-5">
          <div className="pill-card p-6 space-y-3.5">
            <h3 className="font-display text-2xl font-bold text-creamIvory">Leave a Review</h3>
            <input
              type="text"
              value={revName}
              onChange={(e) => setRevName(e.target.value)}
              placeholder="Your name"
              className="w-full px-4 py-2.5 rounded-full bg-creamIvory border border-bronzeDark text-sm"
            />
            <div className="flex items-center gap-2 text-creamIvory text-sm">
              <span>Rating:</span>
              {[1, 2, 3, 4, 5].map((n) => (
                <button
                  key={n}
                  type="button"
                  onClick={() => setRevRating(n)}
                  className="p-1"
                  aria-label={`${n} stars`}
                >
                  <Star
                    className={`w-5 h-5 ${n <= revRating ? "fill-creamIvory text-creamIvory" : "text-creamIvory/40"}`}
                  />
                </button>
              ))}
            </div>
            <textarea
              rows={3}
              value={revComment}
              onChange={(e) => setRevComment(e.target.value)}
              placeholder="Tell us how it looks on your desk or screen..."
              className="w-full px-4 py-2.5 rounded-2xl bg-creamIvory border border-bronzeDark text-sm"
            />
            <div className="grid grid-cols-2 gap-2.5 pt-1">
              <button
                type="button"
                onClick={handleCopyReview}
                className="text-center py-3 rounded-full bg-creamIvory border-2 border-bronzeDark text-rustRed font-label text-[10px] uppercase tracking-[0.16em] font-bold hover:bg-candyPink transition flex items-center justify-center gap-1.5"
              >
                {copiedReview ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                {copiedReview ? "Copied!" : "Copy Text"}
              </button>
              <a
                href="https://instagram.com/themutablemusee"
                target="_blank"
                rel="noopener noreferrer"
                className="text-center py-3 rounded-full foil-border-btn font-label text-[10px] uppercase tracking-[0.16em] flex items-center justify-center gap-1.5"
              >
                <Instagram className="w-3.5 h-3.5" />
                DM on IG
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Related Products */}
      {related.length > 0 && (
        <section className="mt-16">
          <h2 className="font-script text-5xl foil-text mb-7 text-center">You May Also Love</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
