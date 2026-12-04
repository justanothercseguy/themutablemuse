"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Sparkles, Instagram, ArrowRight, ChevronLeft, ChevronRight, Star, Gift } from "lucide-react";
import { ProductCard } from "@/components/shop/ProductCard";
import type { Product } from "@/types";

gsap.registerPlugin(ScrollTrigger);

const CATEGORIES = [
  { name: "Calendars", emoji: "🗓️", slug: "Calendars", soon: false },
  { name: "Vision Boards", emoji: "🎀", slug: "Vision Boards", soon: false },
  { name: "Bookmarks", emoji: "🔖", slug: "Bookmarks", soon: false },
  { name: "Planners & Printables", emoji: "✒️", slug: "Planners & Printables", soon: true },
  { name: "Wallpapers", emoji: "📱", slug: "Wallpapers", soon: true },
  { name: "Posters & Prints", emoji: "🖼️", slug: "Posters & Prints", soon: true },
];

const TESTIMONIALS = [
  {
    note: "You made my vision board with so much love, detail, beauty, and precision—just like you were making your own. It is so aesthetic and matches the vibe completely!",
    product: "Heirloom Polaroid Vision Board",
    rotate: "-rotate-1",
  },
  {
    note: "Absolutely loved this calendar! The details, colours, and overall calm vibe make it feel so comforting—such a unique aesthetic. Cheers to your work!",
    product: "Illustrated Story Calendar",
    rotate: "rotate-1",
  },
  {
    note: "What great creativity and so unique! I really loved your design and quick, polite service—suggest everyone should definitely try this.",
    product: "2026 Calendar",
    rotate: "rotate-1",
  },
  {
    note: "Thank you for customising my yearly calendar as per my needs—it makes setting goals easier, and every month feels like a part of me. So cutesy, aesthetic, and I just love it!",
    product: "Aesthetic Collage Calendar",
    rotate: "-rotate-1",
  },
];

export function HomeClient({
  bestsellers,
  newArrivals,
}: {
  bestsellers: Product[];
  newArrivals: Product[];
}) {
  const rootRef = useRef<HTMLDivElement>(null);
  const heroMockupRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const [carouselIdx, setCarouselIdx] = useState(0);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".gsap-reveal").forEach((el) => {
        gsap.from(el, {
          y: 38,
          opacity: 0,
          rotate: -0.8,
          duration: 0.75,
          ease: "power3.out",
          scrollTrigger: {
            trigger: el,
            start: "top 86%",
            once: true,
          },
        });
      });

      gsap.utils.toArray<HTMLElement>(".gsap-stripe-wipe").forEach((el) => {
        gsap.from(el, {
          scaleX: 0.92,
          opacity: 0,
          duration: 0.8,
          ease: "power2.out",
          scrollTrigger: {
            trigger: el,
            start: "top 85%",
            once: true,
          },
        });
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  const handleHeroMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -ny * 10, ry: nx * 12 });
  };

  const visibleNewArrivals = newArrivals.length
    ? [
        newArrivals[carouselIdx % newArrivals.length],
        newArrivals[(carouselIdx + 1) % newArrivals.length],
        newArrivals[(carouselIdx + 2) % newArrivals.length],
      ].filter(Boolean)
    : [];

  return (
    <div ref={rootRef} className="overflow-hidden">
      {/* ===================================================================== */}
      {/* 1. STORYBOOK CANDY-STRIPED HERO */}
      {/* ===================================================================== */}
      <section
        onMouseMove={handleHeroMouseMove}
        onMouseLeave={() => setTilt({ rx: 0, ry: 0 })}
        className="relative bg-candy-stripes border-b-4 border-bronzeDark py-5 sm:py-20 px-3 sm:px-8"
      >
        {/* Floating Hand-Drawn SVG Flourishes */}
        <svg
          aria-hidden="true"
          viewBox="0 0 120 120"
          className="hidden md:block absolute top-10 left-8 w-20 h-20 text-creamIvory/75 animate-sparklePulse pointer-events-none"
        >
          <path
            d="M60 8 L69 47 L108 56 L69 65 L60 104 L51 65 L12 56 L51 47 Z"
            fill="currentColor"
          />
        </svg>

        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-10 items-center">
          {/* Centerpiece Pill-Card */}
          <div className="lg:col-span-6 text-center lg:text-left">
            <div className="pill-card p-4 sm:p-11 inline-block w-full">
              <div className="inline-flex items-center gap-1.5 sm:gap-2 stamp-circle px-3 sm:px-3.5 py-1 mb-2.5 sm:mb-4">
                <Sparkles className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                <span className="font-label text-[8.5px] sm:text-[10px] uppercase tracking-[0.16em] sm:tracking-[0.28em] font-bold">
                  A Story By Design
                </span>
              </div>

              <h1 className="font-script text-[2.65rem] sm:text-7xl lg:text-[5.25rem] leading-[0.95] foil-text-light mb-2 sm:mb-3">
                The Mutable Muse
              </h1>

              <p className="font-display italic text-base sm:text-2xl text-creamIvory leading-snug mb-3 sm:mb-5">
                Where Parisian patisserie charm meets heirloom calligraphy, vision boards & printable dreams.
              </p>

              <p className="text-xs sm:text-lg text-inkPlum bg-creamIvory/90 rounded-xl sm:rounded-2xl p-2.5 sm:p-4 border border-bronzeDark/60 mb-4 sm:mb-6">
                Shop <strong>instant digital printables</strong> delivered to your inbox in seconds,{" "}
                <strong>ribbon-wrapped physical parcels</strong> shipped across India, or commission a{" "}
                <strong>1-of-1 custom art piece</strong>.
              </p>

              <div className="flex flex-row items-center justify-center lg:justify-start gap-2 sm:gap-3">
                <Link
                  href="/shop"
                  className="flex-1 sm:flex-none justify-center foil-border-btn px-3.5 py-2.5 sm:px-7 sm:py-3.5 rounded-full font-label text-[10px] sm:text-xs uppercase tracking-[0.12em] sm:tracking-[0.22em] font-semibold inline-flex items-center gap-1.5 sm:gap-2 whitespace-nowrap"
                >
                  Enter Studio
                  <span className="hidden sm:inline">• Shop</span>
                  <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                </Link>
                <Link
                  href="/contact"
                  className="flex-1 sm:flex-none text-center stamp-circle px-3.5 py-2.5 sm:px-6 sm:py-3.5 font-label text-[10px] sm:text-xs uppercase tracking-[0.14em] sm:tracking-[0.2em] font-semibold hover:bg-candyPink transition whitespace-nowrap"
                >
                  Custom Art
                </Link>
              </div>
            </div>
          </div>

          {/* Floating 3D-Tilt Mockups (2-col compact on phone/tablet, diagonal on laptop) */}
          <div
            ref={heroMockupRef}
            style={{
              transform: `perspective(1000px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
              transition: "transform 0.22s ease-out",
            }}
            className="lg:col-span-6 grid grid-cols-2 lg:flex lg:flex-col gap-3 sm:gap-6 items-center lg:items-stretch relative"
          >
            {/* Top-Right: Vision Board */}
            <Link
              href="/shop/dream-big-vision-board"
              className="cream-plate p-1.5 sm:p-2.5 w-full lg:ml-auto lg:w-[80%] animate-floatSlow hover:scale-[1.03] transition"
              style={{ animationDelay: "0.4s" }}
            >
              <img
                src="/images/vision-boards/matcha-berry-vision-board.jpg"
                alt="Matcha & Berry Dream Vision Board"
                className="w-full h-auto block rounded-xl sm:rounded-2xl"
              />
              <span className="block text-center mt-1.5 sm:mt-2 font-label text-[8.5px] sm:text-[10px] uppercase tracking-[0.12em] sm:tracking-[0.18em] text-rustRed font-bold">
                Vision Board • ₹239+
              </span>
            </Link>

            {/* Bottom-Left: 2027 Whimsical Calendar */}
            <Link
              href="/shop/2027-whimsy-calendar"
              className="cream-plate p-1.5 sm:p-2.5 w-full lg:mr-auto lg:w-[86%] animate-floatSlow hover:scale-[1.03] transition"
              style={{ animationDelay: "1.2s" }}
            >
              <img
                src="/images/calendars/2027-whimsy-january.jpg"
                alt="2027 Whimsy Collage Calendar"
                className="w-full h-auto block rounded-xl sm:rounded-2xl"
              />
              <span className="block text-center mt-1.5 sm:mt-2 font-label text-[8.5px] sm:text-[10px] uppercase tracking-[0.12em] sm:tracking-[0.18em] text-rustRed font-bold">
                2027 Whimsy • ₹279+
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* 2. INFINITE MARQUEE RIBBON */}
      {/* ===================================================================== */}
      <div className="bg-rustRed text-creamIvory py-2 sm:py-3 border-b-4 border-bronzeDark overflow-hidden whitespace-nowrap">
        <div className="inline-flex animate-marquee">
          {[1, 2, 3, 4].map((idx) => (
            <span
              key={idx}
              className="font-label text-[10px] sm:text-sm uppercase tracking-[0.22em] sm:tracking-[0.3em] px-4"
            >
              ✦ Calendars ✦ Vision Boards ✦ Custom Art ✦ A Story By Design ✦ Instant Downloads ✦ Printed Keepsakes
            </span>
          ))}
        </div>
      </div>

      {/* ===================================================================== */}
      {/* 3. FEATURED COLLECTIONS (STAMP CIRCLE BUBBLES) */}
      {/* ===================================================================== */}
      <section className="max-w-7xl mx-auto px-3 sm:px-8 py-8 sm:py-14 gsap-reveal">
        <div className="text-center mb-5 sm:mb-10">
          <p className="font-label text-[10px] sm:text-xs uppercase tracking-[0.24em] sm:tracking-[0.28em] text-rustRed font-bold">
            Curated Chapters
          </p>
          <h2 className="font-script text-4xl sm:text-6xl foil-text mt-1">
            Browse the Boutique
          </h2>
        </div>

        <div className="grid grid-cols-3 lg:grid-cols-6 gap-2.5 sm:gap-5">
          {CATEGORIES.map((cat) => (
            <Link
              key={cat.name}
              href={`/shop?category=${encodeURIComponent(cat.slug)}`}
              className="group flex flex-col items-center text-center"
            >
              <div className="stamp-circle w-24 h-24 sm:w-32 sm:h-32 flex flex-col items-center justify-center p-2 sm:p-3 group-hover:bg-candyPink group-hover:-translate-y-1.5 transition-all duration-300 relative">
                <div className="absolute inset-1.5 sm:inset-2 rounded-full border border-dashed border-rustRed/50 pointer-events-none" />
                <span className="font-display text-xs sm:text-base font-bold text-rustRed leading-tight">
                  {cat.name}
                </span>
                {cat.soon && (
                  <span className="mt-1 sm:mt-1.5 px-1.5 sm:px-2 py-0.5 rounded-full bg-candyPink border border-rustRed/40 font-label text-[7px] sm:text-[8px] uppercase tracking-wider text-rustRed font-bold">
                    Soon
                  </span>
                )}
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ===================================================================== */}
      {/* 4. BESTSELLERS GRID */}
      {/* ===================================================================== */}
      <section className="bg-candy-stripes-soft border-y-2 border-bronzeDark py-8 sm:py-14 px-3 sm:px-8 gsap-reveal">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 sm:gap-4 mb-5 sm:mb-9">
            <div>
              <p className="font-label text-[10px] sm:text-xs uppercase tracking-[0.22em] sm:tracking-[0.26em] text-rustRed font-bold">
                Most Adored By Patrons
              </p>
              <h2 className="font-script text-4xl sm:text-6xl foil-text">Studio Bestsellers</h2>
            </div>
            <Link
              href="/shop"
              className="stamp-circle px-4 sm:px-5 py-2 sm:py-2.5 font-label text-[10px] sm:text-xs uppercase tracking-[0.18em] sm:tracking-[0.2em] font-semibold hover:bg-candyPink transition self-start"
            >
              View Full Catalogue →
            </Link>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
            {bestsellers.slice(0, 4).map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* 5. NEW ARRIVALS CAROUSEL */}
      {/* ===================================================================== */}
      <section className="max-w-7xl mx-auto px-3 sm:px-8 py-8 sm:py-14 gsap-reveal">
        <div className="flex items-center justify-between gap-4 mb-5 sm:mb-8">
          <div>
            <p className="font-label text-[10px] sm:text-xs uppercase tracking-[0.22em] sm:tracking-[0.26em] text-rustRed font-bold">
              Fresh Off the Easel
            </p>
            <h2 className="font-script text-4xl sm:text-6xl foil-text">New Arrivals</h2>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() =>
                setCarouselIdx((i) => (i - 1 + newArrivals.length) % Math.max(1, newArrivals.length))
              }
              aria-label="Previous new arrivals"
              className="stamp-circle w-9 h-9 sm:w-11 sm:h-11 flex items-center justify-center hover:bg-candyPink transition"
            >
              <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>
            <button
              onClick={() => setCarouselIdx((i) => (i + 1) % Math.max(1, newArrivals.length))}
              aria-label="Next new arrivals"
              className="stamp-circle w-9 h-9 sm:w-11 sm:h-11 flex items-center justify-center hover:bg-candyPink transition"
            >
              <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 sm:gap-6">
          {visibleNewArrivals.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      {/* ===================================================================== */}
      {/* 6. ABOUT THE CREATOR STORYBOOK SECTION */}
      {/* ===================================================================== */}
      <section className="bg-candy-stripes py-8 sm:py-16 px-3 sm:px-8 border-y-4 border-bronzeDark gsap-stripe-wipe">
        <div className="max-w-5xl mx-auto cream-plate p-5 sm:p-12 grid grid-cols-1 md:grid-cols-12 gap-5 sm:gap-8 items-center">
          <div className="md:col-span-5 max-w-[210px] sm:max-w-none mx-auto w-full">
            <div className="pill-card p-2 sm:p-3 rotate-[-2deg]">
              <img
                src="/images/creator-portrait.jpg"
                alt="Adhya Jain, founder of The Mutable Muse"
                className="w-full aspect-[4/5] object-cover rounded-xl sm:rounded-2xl border-2 border-creamIvory"
              />
            </div>
          </div>
          <div className="md:col-span-7 space-y-3 sm:space-y-4 text-center md:text-left">
            <span className="inline-block px-3 sm:px-3.5 py-1 rounded-full bg-candyPink border border-bronzeDark font-label text-[9px] sm:text-[10px] uppercase tracking-[0.2em] sm:tracking-[0.24em] text-rustRed font-bold">
              Meet the Artist Behind the Stripes
            </span>
            <h2 className="font-script text-4xl sm:text-5xl foil-text leading-none">
              Dear Dreamer, Welcome In
            </h2>
            <p className="text-sm sm:text-lg leading-relaxed text-inkPlum/90">
              <em>The Mutable Muse</em> began at a cluttered wooden desk with a cup of masala chai,
              metallic copper pens, and a belief that everyday stationery ought to feel like an
              heirloom love letter. Founded and illustrated by <strong>Adhya Jain</strong> in India,
              every calendar, vision board, and custom commission is crafted to bring theatrical joy
              to your desk and screens.
            </p>
            <p className="text-xs sm:text-base italic text-rustRed">
              Hand-illustrated in small batches with dusty rose cardstock, metallic accents &amp; storybook charm.
            </p>
            <div className="pt-1 sm:pt-2 flex flex-wrap justify-center md:justify-start gap-2.5 sm:gap-3">
              <Link
                href="/contact"
                className="foil-border-btn px-5 sm:px-6 py-2.5 sm:py-3 rounded-full font-label text-[10px] sm:text-xs uppercase tracking-[0.16em] sm:tracking-[0.2em]"
              >
                Request a Custom Story
              </Link>
              <Link
                href="/shop?type=both"
                className="stamp-circle px-4 sm:px-5 py-2.5 sm:py-3 font-label text-[10px] sm:text-xs uppercase tracking-[0.14em] sm:tracking-[0.18em] font-semibold"
              >
                Digital + Printed
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* 7. HANDWRITTEN NOTE TESTIMONIALS */}
      {/* ===================================================================== */}
      <section className="max-w-7xl mx-auto px-3 sm:px-8 py-9 sm:py-16 gsap-reveal">
        <div className="text-center mb-7 sm:mb-10">
          <p className="font-label text-[10px] sm:text-xs uppercase tracking-[0.24em] sm:tracking-[0.28em] text-rustRed font-bold">
            Love Notes From Our Patrons
          </p>
          <h2 className="font-script text-4xl sm:text-6xl foil-text">
            Letters Kept in Our Drawer
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 max-w-5xl mx-auto gap-6 sm:gap-8">
          {TESTIMONIALS.map((t, i) => (
            <div
              key={i}
              className={`cream-plate p-5 sm:p-7 relative ${t.rotate} hover:rotate-0 transition-transform duration-300 flex flex-col justify-between`}
            >
              <div>
                {/* Washi tape top accent */}
                <div
                  aria-hidden="true"
                  className="w-20 sm:w-24 h-4 sm:h-5 bg-candy-stripes-thin opacity-85 border border-bronzeDark/50 mx-auto -mt-7 sm:-mt-10 mb-3 sm:mb-5 rounded-sm shadow-sm"
                />
                <div className="flex items-center gap-1 text-bronzeDark mb-2 sm:mb-3">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Star key={s} className="w-3.5 h-3.5 sm:w-4 sm:h-4 fill-bronzeLight text-bronzeDark" />
                  ))}
                </div>
                <p className="font-serif italic text-base sm:text-xl leading-relaxed text-inkPlum mb-3 sm:mb-5">
                  &ldquo;{t.note}&rdquo;
                </p>
              </div>
              <div className="pt-2.5 sm:pt-3 border-t border-roseDust/60 flex items-center justify-end text-[10px] sm:text-xs">
                <span className="font-label uppercase tracking-wider font-bold text-rustRed">
                  ✦ {t.product}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ===================================================================== */}
      {/* 8. LOYALTY CARD TEASER (MATCHING PHYSICAL CARD) */}
      {/* ===================================================================== */}
      <section className="max-w-5xl mx-auto px-3 sm:px-8 pb-10 sm:pb-16 gsap-reveal">
        <div className="pill-card p-4 sm:p-11 text-center">
          <p className="font-label text-[10px] sm:text-xs uppercase tracking-[0.2em] sm:tracking-[0.26em] text-creamIvory font-bold mb-1">
            Collect Cream Stamps With Every Order
          </p>
          <h2 className="font-script text-4xl sm:text-6xl foil-text-light mb-4 sm:mb-5">
            The Muse Loyalty Card
          </h2>

          {/* Rust-red band with 5 cream circle stamps */}
          <div className="bg-rustRed border-2 border-bronzeLight rounded-3xl sm:rounded-full py-3 sm:py-4 px-2.5 sm:px-8 max-w-2xl mx-auto shadow-pillRust flex items-center justify-between gap-1 sm:gap-4 mb-4 sm:mb-6">
            {[
              { n: 1, reward: "1st Order" },
              { n: 2, reward: "Freebie" },
              { n: 3, reward: "10% Off" },
              { n: 4, reward: "Bonus" },
              { n: 5, reward: "15% Off" },
            ].map((s) => (
              <div key={s.n} className="flex flex-col items-center gap-1 min-w-0">
                <div
                  className={`w-9 h-9 sm:w-14 sm:h-14 rounded-full border-2 border-bronzeLight flex items-center justify-center font-display font-bold text-xs sm:text-base ${
                    s.n <= 2
                      ? "bg-creamIvory text-rustRed shadow-inner"
                      : "bg-creamIvory/20 text-creamIvory border-dashed"
                  }`}
                >
                  {s.n <= 2 ? "✦" : s.n}
                </div>
                <span className="font-label text-[8px] sm:text-[10px] uppercase tracking-wider text-creamIvory text-center leading-tight">
                  {s.reward}
                </span>
              </div>
            ))}
          </div>

          {/* Actual Loyalty Card Front & Back Preview */}
          <div className="grid grid-cols-2 gap-2.5 sm:gap-5 max-w-2xl mx-auto mb-4 sm:mb-6">
            <div className="cream-plate p-1.5 sm:p-2 rotate-[-1.5deg] hover:rotate-0 transition">
              <img
                src="/images/loyalty-card-front.png"
                alt="The Mutable Muse Loyalty Card Front"
                className="w-full h-auto rounded-xl sm:rounded-2xl"
              />
            </div>
            <div className="cream-plate p-1.5 sm:p-2 rotate-[1.5deg] hover:rotate-0 transition">
              <img
                src="/images/loyalty-card-back.png"
                alt="The Mutable Muse Loyalty Card Back with 5 Stamp Circles"
                className="w-full h-auto rounded-xl sm:rounded-2xl"
              />
            </div>
          </div>

          <p className="text-xs sm:text-lg text-inkPlum bg-creamIvory/90 rounded-xl sm:rounded-2xl p-3 sm:p-4 border border-bronzeDark/60 max-w-2xl mx-auto mb-4 sm:mb-6">
            Add our keepsake Loyalty Card for <strong>₹10 (digital)</strong> or{" "}
            <strong>₹50 (printed)</strong> with any order! Unlock a{" "}
            <strong>freebie on Stamp 2</strong>, <strong>10% off on Stamp 3</strong>, and{" "}
            <strong>15% off on Stamp 5</strong>.
          </p>

          <Link
            href="/shop/mutable-muse-loyalty-card"
            className="foil-border-btn px-5 sm:px-7 py-3 sm:py-3.5 rounded-full font-label text-[10px] sm:text-xs uppercase tracking-[0.16em] sm:tracking-[0.22em] inline-flex items-center gap-2"
          >
            <Gift className="w-4 h-4" />
            Add Loyalty Card (₹10–₹50)
          </Link>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* 9. INSTAGRAM @THEMUTABLEMUSEE GALLERY */}
      {/* ===================================================================== */}
      <section className="bg-candy-stripes-soft border-t-2 border-bronzeDark py-8 sm:py-14 px-3 sm:px-8 gsap-reveal">
        <div className="max-w-7xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 stamp-circle px-3.5 sm:px-4 py-1 sm:py-1.5 mb-2.5 sm:mb-3">
            <Instagram className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            <span className="font-label text-[10px] sm:text-xs uppercase tracking-[0.16em] sm:tracking-[0.2em] font-bold">
              @themutablemusee
            </span>
          </div>
          <h2 className="font-script text-4xl sm:text-5xl foil-text mb-5 sm:mb-8">
            Behind the Scenes on Instagram
          </h2>

          <div className="grid grid-cols-3 gap-2 sm:gap-6 max-w-5xl mx-auto mb-5 sm:mb-8">
            {[
              {
                img: "/images/instagram/ig-loyalty-card.jpg",
                cap: "Our signature candy-striped Loyalty Card",
                href: "https://www.instagram.com/p/DgfBWDANJv7/?lqvp=dGZrNnV0d250MHpj",
              },
              {
                img: "/images/instagram/ig-softness-calendar.jpg",
                cap: "Softness learns consistency — 2026 Calendar",
                href: "https://www.instagram.com/p/DSqCSiGE5xB/?jplx=MW55ZWNjcmt4M2kxMg==",
              },
              {
                img: "/images/instagram/ig-vision-template.jpg",
                cap: "Vision Board Template Launch",
                href: "https://www.instagram.com/p/DSwpCjNkxoe/?cnvx=MXR6M2hrdXozZ2swZA==",
              },
            ].map((post, i) => (
              <a
                key={i}
                href={post.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group cream-plate p-1.5 sm:p-2.5 text-left hover:-translate-y-1 transition"
              >
                <img
                  src={post.img}
                  alt={post.cap}
                  loading="lazy"
                  className="w-full aspect-square object-contain bg-creamIvory rounded-lg sm:rounded-xl"
                />
                <p className="mt-1.5 sm:mt-2 text-[9px] sm:text-xs text-inkPlum/85 line-clamp-1 font-medium text-center">
                  {post.cap}
                </p>
              </a>
            ))}
          </div>

          <a
            href="https://instagram.com/themutablemusee"
            target="_blank"
            rel="noopener noreferrer"
            className="foil-border-btn px-6 sm:px-7 py-2.5 sm:py-3 rounded-full font-label text-[10px] sm:text-xs uppercase tracking-[0.18em] sm:tracking-[0.2em] inline-flex items-center gap-2"
          >
            <Instagram className="w-4 h-4" />
            Follow @themutablemusee
          </a>
        </div>
      </section>
    </div>
  );
}
