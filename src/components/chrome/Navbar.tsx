"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Search, ShoppingBag, Heart, Menu, X, Sparkles } from "lucide-react";
import { useStore } from "@/components/providers/StoreProvider";

interface SearchSuggestion {
  id: string;
  slug: string;
  title: string;
  category: string;
  product_type: string;
  base_price_inr: number;
  image: string;
}

export function Navbar() {
  const { cartCount, setCartOpen, wishlist } = useStore();
  const [query, setQuery] = useState("");
  const [suggestions, setSuggestions] = useState<SearchSuggestion[]>([]);
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const trimmed = query.trim();
    if (!trimmed) {
      setSuggestions([]);
      return;
    }
    const t = setTimeout(async () => {
      try {
        const res = await fetch(`/api/search?q=${encodeURIComponent(trimmed)}`);
        if (res.ok) {
          const data = (await res.json()) as { suggestions: SearchSuggestion[] };
          setSuggestions(data.suggestions || []);
        }
      } catch {
        // Ignore
      }
    }, 180);
    return () => clearTimeout(t);
  }, [query]);

  const submitSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;
    setSearchOpen(false);
    router.push(`/shop?q=${encodeURIComponent(query.trim())}`);
  };

  const navLinks = [
    { href: "/shop", label: "Shop All" },
    { href: "/faq", label: "FAQ" },
    { href: "/contact", label: "Contact" },
  ];

  return (
    <header className="sticky top-0 z-[70]">
      {/* Top Promo Ribbon */}
      <div className="bg-rustRed text-creamIvory py-1 sm:py-1.5 px-2 sm:px-4 text-center border-b border-bronzeDark">
        <p className="font-label text-[8.5px] sm:text-[11px] uppercase tracking-[0.1em] sm:tracking-[0.24em] truncate">
          ✦ Digital Printables, Printed Keepsakes &amp; Custom Art • @themutablemusee ✦
        </p>
      </div>

      {/* Main Candy-Striped Header */}
      <div className="bg-candy-stripes border-b-2 border-bronzeDark shadow-md">
        <div className="max-w-7xl mx-auto px-2.5 sm:px-6 py-2 sm:py-3 flex items-center justify-between gap-1.5 sm:gap-3">
          {/* Left: Mobile Menu + Nav Pills */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            <button
              onClick={() => setMobileMenu((v) => !v)}
              aria-label="Toggle navigation menu"
              className="lg:hidden stamp-circle w-8 h-8 sm:w-10 sm:h-10 flex items-center justify-center"
            >
              {mobileMenu ? <X className="w-4 h-4 sm:w-5 sm:h-5" /> : <Menu className="w-4 h-4 sm:w-5 sm:h-5" />}
            </button>

            <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-2">
              {navLinks.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  className="stamp-circle px-3.5 py-1.5 font-label text-[11px] uppercase tracking-[0.16em] font-semibold hover:bg-candyPink transition whitespace-nowrap"
                >
                  {l.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Center: Signature Dusty Rose Logo Plate */}
          <Link
            href="/"
            className="pill-card px-3.5 py-1 sm:px-8 sm:py-2 text-center shrink-0 hover:scale-[1.02] transition-transform"
          >
            <span className="block font-script text-xl sm:text-4xl leading-none foil-text-light whitespace-nowrap">
              The Mutable Muse
            </span>
            <span className="hidden sm:block font-label text-[8px] uppercase tracking-[0.32em] text-creamIvory/95 mt-0.5">
              A Story By Design
            </span>
          </Link>

          {/* Right: Search, Wishlist, Bag */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            <div className="relative">
              <button
                onClick={() => setSearchOpen((v) => !v)}
                aria-label="Search studio"
                className="stamp-circle w-8 h-8 sm:w-10 sm:h-10 flex items-center justify-center hover:bg-candyPink transition"
              >
                <Search className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              </button>

              {searchOpen && (
                <div className="absolute -right-12 sm:right-0 mt-2 w-[calc(100vw-2rem)] max-w-xs sm:w-80 cream-plate p-3 z-50">
                  <form onSubmit={submitSearch} className="flex gap-2">
                    <input
                      type="search"
                      value={query}
                      onChange={(e) => setQuery(e.target.value)}
                      placeholder="Search calendars, boards..."
                      autoFocus
                      className="flex-1 px-3 py-1.5 rounded-full bg-white border border-bronzeDark/60 text-sm focus:outline-none"
                    />
                    <button
                      type="submit"
                      className="px-3 py-1.5 rounded-full bg-rustRed text-creamIvory font-label text-[10px] uppercase tracking-wider"
                    >
                      Go
                    </button>
                  </form>
                  {suggestions.length > 0 && (
                    <ul className="mt-2.5 space-y-1.5 max-h-64 overflow-y-auto">
                      {suggestions.map((s) => (
                        <li key={s.id}>
                          <Link
                            href={`/shop/${s.slug}`}
                            onClick={() => setSearchOpen(false)}
                            className="flex items-center gap-2.5 p-1.5 rounded-xl hover:bg-candyPink/50 transition"
                          >
                            <img
                              src={s.image}
                              alt={s.title}
                              className="w-10 h-12 object-cover rounded-lg border border-bronzeDark/40"
                            />
                            <div className="min-w-0 flex-1">
                              <p className="font-display text-sm font-semibold text-inkPlum truncate">
                                {s.title}
                              </p>
                              <p className="text-[11px] text-rustRed">
                                {s.category} • From ₹{s.base_price_inr}
                              </p>
                            </div>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              )}
            </div>

            <Link
              href="/wishlist"
              aria-label="Wishlist"
              className="hidden sm:flex stamp-circle w-10 h-10 items-center justify-center relative hover:bg-candyPink transition"
            >
              <Heart className="w-4 h-4" />
              {wishlist.length > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-rustRed text-creamIvory text-[10px] flex items-center justify-center font-bold">
                  {wishlist.length}
                </span>
              )}
            </Link>

            <button
              id="muse-cart-button"
              onClick={() => setCartOpen(true)}
              aria-label="Open parcel bag"
              className="stamp-circle h-8 sm:h-10 px-2.5 sm:px-4 flex items-center gap-1 sm:gap-1.5 hover:bg-candyPink transition relative"
            >
              <ShoppingBag className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              <span className="font-label text-[11px] sm:text-xs font-bold">{cartCount}</span>
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenu && (
          <div className="lg:hidden bg-creamIvory border-t-2 border-bronzeDark px-4 py-4 space-y-2">
            {navLinks.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setMobileMenu(false)}
                className="flex items-center justify-between px-4 py-2.5 rounded-full bg-candyPink/45 border border-bronzeDark/50 font-label text-xs uppercase tracking-[0.2em] text-rustRed font-semibold"
              >
                <span>{l.label}</span>
                <Sparkles className="w-3.5 h-3.5" />
              </Link>
            ))}
            <Link
              href="/wishlist"
              onClick={() => setMobileMenu(false)}
              className="flex items-center justify-between px-4 py-2.5 rounded-full bg-candyPink/45 border border-bronzeDark/50 font-label text-xs uppercase tracking-[0.2em] text-rustRed font-semibold"
            >
              <span>Wishlist ({wishlist.length})</span>
              <Heart className="w-3.5 h-3.5" />
            </Link>
          </div>
        )}
      </div>

      {/* Scalloped Awning Trim */}
      <div aria-hidden="true" className="scallop-awning opacity-90 pointer-events-none" />
    </header>
  );
}
