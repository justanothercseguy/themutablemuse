import React from "react";
import Link from "next/link";

export default function NotFoundPage() {
  return (
    <div className="bg-candy-stripes py-20 px-4 min-h-[70vh] flex items-center justify-center">
      <div className="pill-card max-w-xl w-full p-8 sm:p-12 text-center space-y-5">
        <span className="stamp-circle px-4 py-1.5 font-label text-xs uppercase tracking-[0.25em] font-bold inline-block">
          Error 404 • Plot Twist
        </span>
        <h1 className="font-script text-6xl sm:text-7xl foil-text-light leading-none">
          Oops, the Muse Misplaced This Page!
        </h1>
        <p className="text-lg text-creamIvory">
          Perhaps a mischievous studio cat knocked it behind the ribbon drawer, or it drifted away
          like an unsealed love letter.
        </p>
        <div className="flex flex-wrap justify-center gap-3 pt-2">
          <Link
            href="/"
            className="foil-border-btn px-7 py-3 rounded-full font-label text-xs uppercase tracking-[0.2em]"
          >
            Back to the Studio
          </Link>
          <Link
            href="/shop"
            className="stamp-circle px-6 py-3 font-label text-xs uppercase tracking-[0.2em] font-bold"
          >
            Browse the Shop
          </Link>
        </div>
      </div>
    </div>
  );
}
