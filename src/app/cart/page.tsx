"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Download, Truck, Trash2, Gift, Sparkles, Copy, Check, Instagram } from "lucide-react";
import { useStore } from "@/components/providers/StoreProvider";

export default function CartPage() {
  const { cart, updateQty, removeFromCart } = useStore();
  const [giftWrap, setGiftWrap] = useState(false);
  const [giftMessage, setGiftMessage] = useState("");
  const [copied, setCopied] = useState(false);

  const digitalItems = cart.filter((i) => i.fulfillment_type === "digital");
  const physicalItems = cart.filter((i) => i.fulfillment_type === "physical");
  const digitalSubtotal = digitalItems.reduce((s, i) => s + i.unit_price_inr * i.quantity, 0);
  const physicalSubtotal = physicalItems.reduce((s, i) => s + i.unit_price_inr * i.quantity, 0);
  const subtotal = digitalSubtotal + physicalSubtotal;

  const remainingFree = Math.max(0, 999 - physicalSubtotal);
  const freePct = Math.min(100, Math.round((physicalSubtotal / 999) * 100));

  const copySummary = () => {
    const lines = cart.map(
      (i) => `• ${i.quantity}x ${i.title} (${i.variant_name}) — ₹${i.unit_price_inr * i.quantity}`
    );
    const giftNote = giftWrap ? `\nGift Wrap: Yes${giftMessage ? ` ("${giftMessage}")` : ""}` : "";
    const text = `Hi @themutablemusee! I'd love to order:\n${lines.join("\n")}${giftNote}\nEstimated Total: ₹${subtotal}`;
    navigator.clipboard?.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2400);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-8 py-10">
      <div className="text-center mb-10">
        <p className="font-label text-xs uppercase tracking-[0.28em] text-rustRed font-bold">
          Your Storybook Parcel
        </p>
        <h1 className="font-script text-5xl sm:text-6xl foil-text">Parcel Bag</h1>
      </div>

      {cart.length === 0 ? (
        <div className="cream-plate p-12 text-center max-w-xl mx-auto space-y-4">
          <Sparkles className="w-10 h-10 text-rustRed mx-auto" />
          <h2 className="font-display text-2xl font-bold text-inkPlum">Your bag is waiting for magic</h2>
          <p className="text-inkPlum/80">
            Browse instant printable calendars, vision boards, or tactile ribbon-wrapped keepsakes.
          </p>
          <Link
            href="/shop"
            className="inline-block foil-border-btn px-7 py-3 rounded-full font-label text-xs uppercase tracking-[0.2em]"
          >
            Browse Boutique
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Items */}
          <div className="lg:col-span-7 space-y-6">
            {physicalItems.length > 0 && (
              <div className="cream-plate p-5">
                <div className="flex justify-between text-xs font-label uppercase tracking-wider text-rustRed font-bold mb-2">
                  <span>
                    {remainingFree === 0
                      ? "✦ Complimentary Boutique Shipping Unlocked!"
                      : `Add ₹${remainingFree} more in physical items for FREE shipping`}
                  </span>
                  <span>{freePct}%</span>
                </div>
                <div className="w-full h-3 rounded-full bg-candyPink/50 border border-bronzeDark overflow-hidden">
                  <div
                    style={{ width: `${freePct}%` }}
                    className="h-full bg-candy-stripes-thin transition-all duration-500"
                  />
                </div>
              </div>
            )}

            {digitalItems.length > 0 && (
              <div className="cream-plate p-6 space-y-4">
                <div className="flex items-center gap-2 text-rustRed border-b border-roseDust/50 pb-2">
                  <Download className="w-4 h-4" />
                  <h2 className="font-label text-xs uppercase tracking-[0.22em] font-bold">
                    Digital Editions
                  </h2>
                </div>
                {digitalItems.map((item) => (
                  <div key={item.variant_id} className="flex gap-4 items-center">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-20 h-24 object-cover rounded-2xl border border-bronzeDark/50"
                    />
                    <div className="flex-1">
                      <Link href={`/shop/${item.slug}`} className="font-display text-lg font-bold hover:text-rustRed">
                        {item.title}
                      </Link>
                      <p className="text-sm text-inkPlum/75">{item.variant_name}</p>
                      <span className="inline-block mt-1 px-2.5 py-0.5 rounded-full bg-candyPink text-rustRed text-[10px] font-label uppercase">
                        Qty 1 (Digital Edition)
                      </span>
                    </div>
                    <div className="text-right space-y-2">
                      <p className="font-display text-lg font-bold text-rustRed">
                        {item.unit_price_inr === 0 ? "Free" : `₹${item.unit_price_inr}`}
                      </p>
                      <button
                        onClick={() => removeFromCart(item.variant_id)}
                        className="text-inkPlum/55 hover:text-rustRed"
                        aria-label="Remove item"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {physicalItems.length > 0 && (
              <div className="cream-plate p-6 space-y-4">
                <div className="flex items-center gap-2 text-rustRed border-b border-roseDust/50 pb-2">
                  <Truck className="w-4 h-4" />
                  <h2 className="font-label text-xs uppercase tracking-[0.22em] font-bold">
                    Physical Parcels (Packed &amp; Shipped)
                  </h2>
                </div>
                {physicalItems.map((item) => (
                  <div key={item.variant_id} className="flex gap-4 items-center">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-20 h-24 object-cover rounded-2xl border border-bronzeDark/50"
                    />
                    <div className="flex-1">
                      <Link href={`/shop/${item.slug}`} className="font-display text-lg font-bold hover:text-rustRed">
                        {item.title}
                      </Link>
                      <p className="text-sm text-inkPlum/75">{item.variant_name}</p>
                      <div className="mt-2 inline-flex items-center gap-2 border border-bronzeDark rounded-full px-3 py-0.5 bg-white">
                        <button onClick={() => updateQty(item.variant_id, item.quantity - 1)}>-</button>
                        <span className="text-sm font-semibold">{item.quantity}</span>
                        <button onClick={() => updateQty(item.variant_id, item.quantity + 1)}>+</button>
                      </div>
                    </div>
                    <div className="text-right space-y-2">
                      <p className="font-display text-lg font-bold text-rustRed">
                        ₹{item.unit_price_inr * item.quantity}
                      </p>
                      <button
                        onClick={() => removeFromCart(item.variant_id)}
                        className="text-inkPlum/55 hover:text-rustRed"
                        aria-label="Remove item"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}

                {/* Gift Wrap */}
                <div className="pt-4 border-t border-roseDust/50 space-y-2.5">
                  <label className="flex items-center gap-2.5 cursor-pointer font-semibold text-sm text-rustRed">
                    <input
                      type="checkbox"
                      checked={giftWrap}
                      onChange={(e) => setGiftWrap(e.target.checked)}
                      className="accent-rustRed w-4 h-4"
                    />
                    <Gift className="w-4 h-4" />
                    Add complimentary candy-striped ribbon wrap &amp; handwritten gift note
                  </label>
                  {giftWrap && (
                    <textarea
                      rows={2}
                      value={giftMessage}
                      onChange={(e) => setGiftMessage(e.target.value)}
                      placeholder="Write your gift note for the recipient..."
                      className="w-full px-4 py-2.5 rounded-2xl bg-white border border-bronzeDark/50 text-sm"
                    />
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Right Summary */}
          <div className="lg:col-span-5 pill-card p-6 sm:p-8 space-y-5">
            <h2 className="font-display text-2xl font-bold text-creamIvory">Parcel Summary</h2>

            <div className="bg-creamIvory/95 rounded-2xl p-5 space-y-2.5 text-sm border border-bronzeDark">
              {digitalSubtotal > 0 && (
                <div className="flex justify-between">
                  <span>Digital Editions</span>
                  <span className="font-semibold">₹{digitalSubtotal}</span>
                </div>
              )}
              {physicalSubtotal > 0 && (
                <div className="flex justify-between">
                  <span>Physical Keepsakes</span>
                  <span className="font-semibold">₹{physicalSubtotal}</span>
                </div>
              )}
              <div className="flex justify-between font-display text-xl font-bold text-rustRed pt-2 border-t border-roseDust">
                <span>Estimated Total</span>
                <span>₹{subtotal}</span>
              </div>
            </div>

            <div className="space-y-3">
              <button
                type="button"
                onClick={copySummary}
                className="w-full stamp-circle py-3 font-label text-xs uppercase tracking-[0.2em] font-bold flex items-center justify-center gap-2"
              >
                {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                {copied ? "Order List Copied!" : "Copy Bag Summary"}
              </button>

              <a
                href="https://instagram.com/themutablemusee"
                target="_blank"
                rel="noopener noreferrer"
                className="foil-border-btn w-full py-3.5 rounded-full font-label text-xs uppercase tracking-[0.22em] flex items-center justify-center gap-2"
              >
                <Instagram className="w-4 h-4" />
                DM @themutablemusee to Order
              </a>

              <Link
                href="/contact"
                className="block text-center text-xs font-label uppercase tracking-widest text-creamIvory underline pt-1"
              >
                Or send inquiry via Studio Contact Form →
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
