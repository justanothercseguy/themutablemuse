"use client";

import React from "react";
import Link from "next/link";
import { Instagram } from "lucide-react";

export function Footer() {
  return (
    <footer className="mt-10 sm:mt-20 bg-candy-stripes border-t-4 border-bronzeDark pt-8 sm:pt-14 pb-6 sm:pb-10 px-3 sm:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="cream-plate p-5 sm:p-10">
          <div className="grid grid-cols-2 md:grid-cols-12 gap-6 sm:gap-8 items-start">
            {/* Brand Column */}
            <div className="col-span-2 md:col-span-6 space-y-3 sm:space-y-4">
              <div className="pill-card inline-block px-6 py-2.5">
                <span className="font-script text-3xl foil-text-light">The Mutable Muse</span>
              </div>
              <p className="font-label text-[11px] uppercase tracking-[0.26em] text-rustRed font-semibold">
                A Story By Design
              </p>
              <p className="text-base text-inkPlum/85 leading-relaxed max-w-md">
                An independent Indian art &amp; design atelier crafting whimsical printable suites,
                tactile printed keepsakes, and heirloom custom commissions.
              </p>
              <a
                href="https://instagram.com/themutablemusee"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 stamp-circle px-4 py-2 font-label text-xs uppercase tracking-wider hover:bg-candyPink transition"
              >
                <Instagram className="w-4 h-4" />
                @themutablemusee
              </a>
            </div>

            {/* Boutique Links */}
            <div className="col-span-1 md:col-span-3 space-y-2.5 sm:space-y-3">
              <h3 className="font-label text-xs uppercase tracking-[0.22em] text-rustRed font-bold">
                Boutique
              </h3>
              <ul className="space-y-2 sm:space-y-2.5 text-sm sm:text-base">
                <li>
                  <Link href="/shop" className="hover:text-rustRed underline-offset-4 hover:underline">
                    All Creations
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="hover:text-rustRed underline-offset-4 hover:underline">
                    Custom Commissions
                  </Link>
                </li>
                <li>
                  <Link href="/wishlist" className="hover:text-rustRed underline-offset-4 hover:underline">
                    My Wishlist
                  </Link>
                </li>
                <li>
                  <Link href="/cart" className="hover:text-rustRed underline-offset-4 hover:underline">
                    Cart
                  </Link>
                </li>
              </ul>
            </div>

            {/* Policies & Help */}
            <div className="col-span-1 md:col-span-3 space-y-2.5 sm:space-y-3">
              <h3 className="font-label text-xs uppercase tracking-[0.22em] text-rustRed font-bold">
                Policies &amp; Help
              </h3>
              <ul className="space-y-2 sm:space-y-2.5 text-sm sm:text-base">
                <li>
                  <Link href="/policies/terms" className="hover:text-rustRed underline-offset-4 hover:underline">
                    Terms of Studio
                  </Link>
                </li>
                <li>
                  <Link href="/faq" className="hover:text-rustRed underline-offset-4 hover:underline">
                    FAQ
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="hover:text-rustRed underline-offset-4 hover:underline">
                    Contact Studio
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-roseDust/60 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-inkPlum/75">
            <p>By The Mutable Muse • India</p>
            <span>© {new Date().getFullYear()} The Mutable Muse</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
