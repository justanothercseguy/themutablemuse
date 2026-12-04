"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { Search, Sparkles, ArrowRight } from "lucide-react";
import { ProductCard } from "@/components/shop/ProductCard";
import type { Product } from "@/types";

const CATEGORIES = [
  "All",
  "Calendars",
  "Vision Boards",
  "Bookmarks",
  "Loyalty Card",
  "Planners & Printables",
  "Wallpapers",
  "Posters & Prints",
];

const COMING_SOON_COPY: Record<
  string,
  { title: string; subtitle: string; customPitch: string; emoji: string }
> = {
  "Planners & Printables": {
    title: "Ready-Made Planners Are Coming Soon!",
    emoji: "✒️",
    subtitle:
      "Adhya is currently crafting our debut collection of whimsical planners and printable spreads.",
    customPitch:
      "Want a personalized monthly, study, or ritual planner designed around your exact schedule and aesthetic right now? Custom planner orders are open!",
  },
  Wallpapers: {
    title: "Phone & Desktop Wallpapers Are Coming Soon!",
    emoji: "📱",
    subtitle:
      "Our curated candy-striped phone & iPad wallpaper packs are brewing in the studio.",
    customPitch:
      "Want a 1-of-1 custom phone wallpaper featuring your favorite quotes, colors, pets, or moodboard collage? Commission yours today!",
  },
  "Posters & Prints": {
    title: "Posters & Art Prints Are Coming Soon!",
    emoji: "🖼️",
    subtitle:
      "Our gallery-wall poster prints and letterpress treasures are launching very soon.",
    customPitch:
      "Dreaming of a custom-illustrated poster, birthday gift print, or bespoke wall art piece right now? Custom poster orders are open!",
  },
};

export function ShopClient({
  initialProducts,
  initialCategory = "All",
  initialQuery = "",
}: {
  initialProducts: Product[];
  initialCategory?: string;
  initialType?: string;
  initialQuery?: string;
}) {
  const [category, setCategory] = useState(initialCategory);
  const [query, setQuery] = useState(initialQuery);

  useEffect(() => {
    setCategory(initialCategory);
  }, [initialCategory]);

  useEffect(() => {
    setQuery(initialQuery);
  }, [initialQuery]);

  const comingSoonInfo = COMING_SOON_COPY[category];

  const suggestions = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return initialProducts
      .filter((p) => p.title.toLowerCase().includes(q) || p.category.toLowerCase().includes(q))
      .slice(0, 5);
  }, [query, initialProducts]);

  const filtered = useMemo(() => {
    let list = [...initialProducts];

    if (category !== "All") {
      list = list.filter((p) => p.category.toLowerCase() === category.toLowerCase());
    }
    if (query.trim()) {
      const q = query.trim().toLowerCase();
      list = list.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.subtitle.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.tags.some((t) => t.toLowerCase().includes(q))
      );
    }

    return list;
  }, [initialProducts, category, query]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-8 py-10">
      {/* Header Banner */}
      <div className="pill-card p-6 sm:p-10 text-center mb-10">
        <p className="font-label text-xs uppercase tracking-[0.28em] text-creamIvory">
          The Mutable Muse Catalogue
        </p>
        <h1 className="font-script text-5xl sm:text-7xl foil-text-light mt-1">
          Curated Paper &amp; Pixel Dreams
        </h1>
        <p className="text-base sm:text-lg text-creamIvory/95 max-w-2xl mx-auto mt-2">
          Instant digital downloads, tactile 300 GSM printed editions, and bespoke custom keepsakes.
        </p>
      </div>

      {/* Search Bar & Variety Tabs */}
      <div className="cream-plate p-5 sm:p-6 mb-8 space-y-4">
        <div className="relative max-w-xl">
          <div className="flex items-center bg-white border-2 border-bronzeDark/60 rounded-full px-4 py-2.5">
            <Search className="w-4 h-4 text-rustRed mr-2.5 shrink-0" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search calendars, vision boards, bookmarks..."
              className="w-full text-sm bg-transparent focus:outline-none"
            />
          </div>
          {query.trim() && suggestions.length > 0 && (
            <div className="absolute left-0 right-0 mt-1 bg-creamIvory border-2 border-bronzeDark rounded-2xl p-2 shadow-lg z-30">
              {suggestions.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setQuery(s.title)}
                  className="w-full text-left px-3 py-1.5 rounded-xl hover:bg-candyPink/50 text-sm flex justify-between"
                >
                  <span className="font-semibold">{s.title}</span>
                  <span className="text-rustRed">₹{s.base_price_inr}</span>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Category Pills */}
        <div className="flex flex-wrap gap-2 pt-3 border-t border-roseDust/40">
          {CATEGORIES.map((c) => {
            const isSoon = Boolean(COMING_SOON_COPY[c]);
            return (
              <button
                key={c}
                onClick={() => setCategory(c)}
                className={`px-4 py-1.5 rounded-full font-label text-[11px] uppercase tracking-[0.16em] border transition inline-flex items-center gap-1.5 ${
                  category === c
                    ? "bg-roseDust text-inkPlum font-bold border-bronzeDark shadow-sm"
                    : "bg-creamIvory text-inkPlum/85 border-bronzeDark/40 hover:bg-candyPink/50"
                }`}
              >
                <span>{c}</span>
                {isSoon && (
                  <span className="text-[9px] px-1.5 py-0.5 rounded-full bg-candyPink text-rustRed font-bold">
                    Soon
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Coming Soon + Custom Orders Open Showcase */}
      {comingSoonInfo ? (
        <div className="pill-card p-8 sm:p-14 text-center max-w-3xl mx-auto space-y-5">
          <span className="stamp-circle px-4 py-1.5 font-label text-xs uppercase tracking-[0.24em] font-bold inline-block">
            {comingSoonInfo.emoji} Coming Soon • Custom Orders Open
          </span>
          <h2 className="font-script text-5xl sm:text-6xl foil-text-light leading-tight">
            {comingSoonInfo.title}
          </h2>
          <p className="text-lg text-creamIvory max-w-xl mx-auto">
            {comingSoonInfo.subtitle}
          </p>
          <div className="bg-creamIvory/95 rounded-2xl p-5 border-2 border-bronzeDark max-w-xl mx-auto text-inkPlum space-y-2">
            <p className="font-label text-[11px] uppercase tracking-[0.22em] text-rustRed font-bold">
              ✦ Custom Orders Available Now ✦
            </p>
            <p className="text-base">{comingSoonInfo.customPitch}</p>
          </div>
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <Link
              href="/contact"
              className="foil-border-btn px-7 py-3.5 rounded-full font-label text-xs uppercase tracking-[0.2em] inline-flex items-center gap-2"
            >
              Order Custom{" "}
              {category === "Planners & Printables"
                ? "Planner"
                : category === "Wallpapers"
                ? "Wallpaper"
                : "Poster"}
              <ArrowRight className="w-4 h-4" />
            </Link>
            <button
              type="button"
              onClick={() => setCategory("All")}
              className="stamp-circle px-6 py-3.5 font-label text-xs uppercase tracking-[0.18em] font-bold hover:bg-candyPink transition"
            >
              Browse Available Creations
            </button>
          </div>
        </div>
      ) : (
        <>
          {/* Results Count */}
          <p className="font-label text-xs uppercase tracking-[0.2em] text-rustRed mb-5 flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5" />
            Showing {filtered.length} {filtered.length === 1 ? "creation" : "creations"}
          </p>

          {/* Grid */}
          {filtered.length === 0 ? (
            <div className="cream-plate p-12 text-center">
              <h3 className="font-display text-2xl text-rustRed mb-2">
                No creations matched &ldquo;{query}&rdquo;
              </h3>
              <p className="text-inkPlum/80 mb-5">
                Try clearing the search box or switching categories.
              </p>
              <button
                onClick={() => {
                  setCategory("All");
                  setQuery("");
                }}
                className="foil-border-btn px-6 py-2.5 rounded-full font-label text-xs uppercase tracking-[0.2em]"
              >
                Show All Creations
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-6">
              {filtered.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
}
