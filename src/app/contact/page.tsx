"use client";

import React, { useMemo, useState } from "react";
import { Mail, Instagram, Copy, Check } from "lucide-react";

const STUDIO_GMAIL = "adhyajainn14@gmail.com";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [phoneOrEmail, setPhoneOrEmail] = useState("");
  const [topic, setTopic] = useState("Custom Vision Board / Calendar");
  const [message, setMessage] = useState("");
  const [copiedMail, setCopiedMail] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const curatedMail = useMemo(() => {
    const subject = `[The Mutable Muse] ${topic}${name.trim() ? ` — ${name.trim()}` : ""}`;
    return [
      `To: ${STUDIO_GMAIL}`,
      `Subject: ${subject}`,
      "",
      `Hi Adhya!`,
      "",
      `Name: ${name.trim() || "—"}`,
      `Contact (Phone / Email): ${phoneOrEmail.trim() || "—"}`,
      `Inquiry Type: ${topic}`,
      "",
      `Message:`,
      message.trim() || "(Write your custom idea or question above)",
      "",
      `Sent with love via The Mutable Muse`,
    ].join("\n");
  }, [name, phoneOrEmail, topic, message]);

  const handleCopyCuratedMail = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await navigator.clipboard.writeText(curatedMail);
      setCopiedMail(true);
      setTimeout(() => setCopiedMail(false), 2600);
    } catch {
      // Fallback select if clipboard API is unavailable
    }
  };

  const handleCopyEmailOnly = async () => {
    try {
      await navigator.clipboard.writeText(STUDIO_GMAIL);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Ignore
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-8 py-12 space-y-8">
      <div className="pill-card p-6 sm:p-10 text-center">
        <p className="font-label text-xs uppercase tracking-[0.26em] text-creamIvory">
          Write to Adhya&apos;s Studio
        </p>
        <h1 className="font-script text-5xl sm:text-6xl foil-text-light mt-1">
          Contact &amp; Custom Art Requests
        </h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
        <div className="md:col-span-5 cream-plate p-6 space-y-4">
          <h2 className="font-display text-2xl font-bold text-rustRed">Direct Studio Notes</h2>
          <p className="text-base">
            Dreaming of a custom vision board, calendar, phone wallpaper, planner, or poster? Fill
            in your note on the right, copy your curated mail, and paste it straight into Gmail!
          </p>
          <div className="space-y-3 text-sm pt-2">
            <div className="flex flex-wrap items-center gap-2">
              <a
                href={`mailto:${STUDIO_GMAIL}`}
                className="flex items-center gap-2 font-semibold text-rustRed hover:underline break-all"
              >
                <Mail className="w-4 h-4 shrink-0" /> {STUDIO_GMAIL}
              </a>
              <button
                type="button"
                onClick={handleCopyEmailOnly}
                className="stamp-circle px-2.5 py-1 text-[10px] font-label uppercase tracking-wider font-bold inline-flex items-center gap-1"
              >
                {copiedEmail ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                {copiedEmail ? "Copied" : "Copy ID"}
              </button>
            </div>
            <a
              href="https://instagram.com/themutablemusee"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 font-semibold text-rustRed hover:underline"
            >
              <Instagram className="w-4 h-4 shrink-0" /> DM @themutablemusee on Instagram
            </a>
          </div>
        </div>

        <div className="md:col-span-7 cream-plate p-6 sm:p-8">
          <form onSubmit={handleCopyCuratedMail} className="space-y-4">
            <h2 className="font-display text-2xl font-bold text-rustRed">
              Draft a Message for {STUDIO_GMAIL}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your Name"
                className="px-4 py-2.5 rounded-2xl bg-white border border-bronzeDark/60 text-sm"
              />
              <input
                value={phoneOrEmail}
                onChange={(e) => setPhoneOrEmail(e.target.value)}
                placeholder="Your Phone or Email"
                className="px-4 py-2.5 rounded-2xl bg-white border border-bronzeDark/60 text-sm"
              />
            </div>
            <select
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              className="w-full px-4 py-2.5 rounded-2xl bg-white border border-bronzeDark/60 text-sm"
            >
              <option>Custom Art Commission</option>
              <option>Custom Phone Wallpaper</option>
              <option>Custom Planner</option>
              <option>Custom Poster / Print</option>
              <option>Custom Vision Board / Calendar</option>
              <option>Order Question / Support</option>
            </select>
            <textarea
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Share your vision, colors, vibe, or question..."
              className="w-full px-4 py-2.5 rounded-2xl bg-white border border-bronzeDark/60 text-sm"
            />

            {/* Live Curated Mail Preview */}
            <div className="p-4 rounded-2xl bg-candyPink/35 border border-bronzeDark/50 space-y-1.5">
              <p className="font-label text-[10px] uppercase tracking-[0.2em] text-rustRed font-bold">
                Curated Mail Preview (Ready to Paste)
              </p>
              <pre className="whitespace-pre-wrap font-serif text-sm text-inkPlum/90 leading-snug">
                {curatedMail}
              </pre>
            </div>

            <button
              type="submit"
              className="foil-border-btn px-7 py-3 rounded-full font-label text-xs uppercase tracking-[0.2em] inline-flex items-center gap-2"
            >
              {copiedMail ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              {copiedMail ? "Curated Mail Copied!" : "Copy Curated Mail"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
