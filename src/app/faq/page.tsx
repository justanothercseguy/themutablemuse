import React from "react";
import Link from "next/link";

const FAQS = [
  {
    q: "How do I receive Digital Creations?",
    a: "Digital printables, calendars, vision boards, and wallpapers are delivered as high-resolution PDF/PNG files straight to your email once your order is confirmed.",
  },
  {
    q: "Can I mix Digital and Physical products in one bag?",
    a: "Yes! Build your dream bag combining printable downloads and ribbon-wrapped printed keepsakes, copy your parcel summary, and message @themutablemusee on Instagram or via Contact.",
  },
  {
    q: "How does the 5-Stamp Muse Loyalty Card work?",
    a: "Every order can include our candy-striped loyalty card for ₹10 with digital orders or ₹50 with printed orders. Stamp 2 unlocks a freebie, Stamp 3 gives 10% off, and Stamp 5 unlocks 15% off!",
  },
  {
    q: "How do Custom Commissions work?",
    a: "Submit your idea, palette, and inspiration via our Contact page or Instagram DM. We'll review it and reach out directly to bring your one-of-a-kind piece to life.",
  },
];

export default function FaqPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-8 py-12 space-y-8">
      <div className="pill-card p-6 sm:p-10 text-center">
        <p className="font-label text-xs uppercase tracking-[0.26em] text-creamIvory">
          Curious Minds
        </p>
        <h1 className="font-script text-5xl sm:text-6xl foil-text-light mt-1">
          Frequently Asked Questions
        </h1>
      </div>

      <div className="space-y-4">
        {FAQS.map((item, i) => (
          <div key={i} className="cream-plate p-6 space-y-2">
            <h2 className="font-display text-xl font-bold text-rustRed">{item.q}</h2>
            <p className="text-base leading-relaxed text-inkPlum/90">{item.a}</p>
          </div>
        ))}
      </div>

      <div className="text-center">
        <Link
          href="/contact"
          className="foil-border-btn px-7 py-3 rounded-full font-label text-xs uppercase tracking-[0.2em] inline-block"
        >
          Still Have a Question? Write to Us
        </Link>
      </div>
    </div>
  );
}
