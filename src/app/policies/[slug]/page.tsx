import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";

const POLICIES: Record<
  string,
  { title: string; subtitle: string; sections: Array<{ heading: string; body: string }> }
> = {
  terms: {
    title: "Terms & Conditions of the Studio",
    subtitle: "Payments, customizations, refunds & creative rights at The Mutable Muse",
    sections: [
      {
        heading: "1. Advance Payment Required",
        body: "For every order, whether digital or printed, full payment must be completed and verified before digital files are delivered or physical parcels enter production and shipment.",
      },
      {
        heading: "2. Strict No-Return Policy",
        body: "Because every creation at The Mutable Muse is curated, printed, or tailored to order, no returns or exchanges are accepted once an order is placed.",
      },
      {
        heading: "3. Refunds (Genuine Documented Cases Only)",
        body: "Refunds are provided in genuine, well-documented cases, such as clear transit damage supported by an unedited unboxing video and photos. If the issue is reported within 48 hours of delivery with genuine documentation, the entire refund will be provided. Digital products are non-refundable once delivered.",
      },
      {
        heading: "4. Customizations & Separate Charges",
        body: "Customizations across calendars, vision boards, phone wallpapers, planners, and posters are warmly welcome. Custom work is quoted and charged separately based on design complexity, scope, and current studio demand before work begins.",
      },
      {
        heading: "5. Processing Timelines & Creative Approvals",
        body: "Custom and printed items require studio crafting time prior to dispatch, and estimated timelines are shared upon order confirmation. Once final custom artwork is approved for printing or export, further alterations may incur an additional fee.",
      },
      {
        heading: "6. Personal Use License & Intellectual Property",
        body: "All illustrations, layouts, and designs remain the intellectual property of The Mutable Muse (Adhya Jain) and are licensed strictly for personal, non-commercial use. Reselling, redistributing, or reproducing studio files is not permitted.",
      },
    ],
  },
};

export default async function PolicyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const policy = POLICIES[slug];
  if (!policy) notFound();

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-8 py-8 sm:py-12 space-y-6 sm:space-y-8">
      <div className="pill-card p-6 sm:p-10 text-center">
        <p className="font-label text-[10px] sm:text-xs uppercase tracking-[0.2em] sm:tracking-[0.26em] text-creamIvory">
          The Mutable Muse Ledger
        </p>
        <h1 className="font-script text-4xl sm:text-6xl foil-text-light mt-1 leading-tight">
          {policy.title}
        </h1>
        <p className="text-sm sm:text-base text-creamIvory/95 mt-2">{policy.subtitle}</p>
      </div>

      <div className="cream-plate p-5 sm:p-10 space-y-5 sm:space-y-6">
        {policy.sections.map((s, i) => (
          <section
            key={i}
            className="space-y-2 border-b border-roseDust/40 pb-5 last:border-none last:pb-0"
          >
            <h2 className="font-display text-xl sm:text-2xl font-bold text-rustRed">{s.heading}</h2>
            <p className="text-base sm:text-lg leading-relaxed text-inkPlum/90">{s.body}</p>
          </section>
        ))}

        <div className="pt-4 flex flex-wrap gap-3">
          <Link
            href="/contact"
            className="foil-border-btn px-6 py-2.5 rounded-full font-label text-xs uppercase tracking-wider"
          >
            Contact Studio
          </Link>
          <Link
            href="/shop"
            className="stamp-circle px-6 py-2.5 font-label text-xs uppercase tracking-wider font-bold"
          >
            Back to Boutique
          </Link>
        </div>
      </div>
    </div>
  );
}
