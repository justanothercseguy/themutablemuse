"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { X, Trash2, Sparkles, Truck, Download, ShoppingBag, Copy, Check, Instagram } from "lucide-react";
import { useStore } from "@/components/providers/StoreProvider";

export function CartDrawer() {
  const { cart, cartOpen, setCartOpen, updateQty, removeFromCart } = useStore();
  const [copied, setCopied] = useState(false);

  const digitalItems = cart.filter((i) => i.fulfillment_type === "digital");
  const physicalItems = cart.filter((i) => i.fulfillment_type === "physical");

  const digitalTotal = digitalItems.reduce((s, i) => s + i.unit_price_inr * i.quantity, 0);
  const physicalTotal = physicalItems.reduce((s, i) => s + i.unit_price_inr * i.quantity, 0);
  const subtotal = digitalTotal + physicalTotal;

  const copyOrderSummary = () => {
    const lines = cart.map(
      (i) => `• ${i.quantity}x ${i.title} (${i.variant_name}) — ₹${i.unit_price_inr * i.quantity}`
    );
    const text = `Hi @themutablemusee! I'd love to order:\n${lines.join("\n")}\nEstimated Total: ₹${subtotal}`;
    navigator.clipboard?.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  return (
    <AnimatePresence>
      {cartOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setCartOpen(false)}
            className="fixed inset-0 z-[90] bg-inkPlum/45 backdrop-blur-xs"
          />
          <motion.aside
            aria-label="Your Muse Bag"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 320, damping: 32 }}
            className="fixed right-0 top-0 bottom-0 z-[100] w-full max-w-md bg-creamIvory border-l-4 border-bronzeDark shadow-2xl flex flex-col"
          >
            {/* Header */}
            <div className="bg-candy-stripes p-4 border-b-2 border-bronzeDark flex items-center justify-between">
              <div className="bg-creamIvory px-4 py-1.5 rounded-full border-2 border-bronzeDark flex items-center gap-2">
                <ShoppingBag className="w-4 h-4 text-rustRed" />
                <span className="font-label text-xs uppercase tracking-[0.2em] font-semibold text-rustRed">
                  Your Parcel Bag ({cart.reduce((s, i) => s + i.quantity, 0)})
                </span>
              </div>
              <button
                onClick={() => setCartOpen(false)}
                aria-label="Close bag"
                className="stamp-circle w-9 h-9 flex items-center justify-center hover:scale-105 transition"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Cart Body */}
            <div className="flex-1 overflow-y-auto p-5 space-y-5">
              {cart.length === 0 ? (
                <div className="text-center py-14 px-4">
                  <div className="stamp-circle w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                    <Sparkles className="w-7 h-7 text-rustRed" />
                  </div>
                  <h3 className="font-display text-2xl text-rustRed mb-2">Your gift box is empty</h3>
                  <p className="text-base text-inkPlum/80 mb-6">
                    Fill it with illustrated calendars, dreamy vision boards, or custom keepsakes.
                  </p>
                  <Link
                    href="/shop"
                    onClick={() => setCartOpen(false)}
                    className="inline-block foil-border-btn px-6 py-3 rounded-full font-label text-xs uppercase tracking-[0.2em]"
                  >
                    Explore the Studio
                  </Link>
                </div>
              ) : (
                <>
                  {digitalItems.length > 0 && (
                    <div>
                      <div className="flex items-center gap-2 mb-2.5">
                        <Download className="w-4 h-4 text-rustRed" />
                        <span className="font-label text-[11px] uppercase tracking-[0.2em] font-semibold text-rustRed">
                          Digital Editions
                        </span>
                      </div>
                      <div className="space-y-3">
                        {digitalItems.map((item) => (
                          <div
                            key={item.variant_id}
                            className="flex gap-3 p-3 rounded-2xl bg-white/80 border border-roseDust"
                          >
                            <img
                              src={item.image}
                              alt={item.title}
                              className="w-16 h-20 object-cover rounded-xl border border-bronzeDark/40"
                            />
                            <div className="flex-1 min-w-0">
                              <Link
                                href={`/shop/${item.slug}`}
                                onClick={() => setCartOpen(false)}
                                className="font-display text-base font-semibold text-inkPlum hover:text-rustRed truncate block"
                              >
                                {item.title}
                              </Link>
                              <p className="text-xs text-inkPlum/70">{item.variant_name}</p>
                              <div className="mt-2 flex items-center justify-between">
                                <span className="font-semibold text-rustRed">
                                  {item.unit_price_inr === 0 ? "Free" : `₹${item.unit_price_inr}`}
                                </span>
                                <span className="font-label text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-full bg-candyPink text-rustRed">
                                  Qty 1 (Digital)
                                </span>
                              </div>
                            </div>
                            <button
                              onClick={() => removeFromCart(item.variant_id)}
                              aria-label={`Remove ${item.title}`}
                              className="text-inkPlum/50 hover:text-rustRed self-start p-1"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {physicalItems.length > 0 && (
                    <div>
                      <div className="flex items-center gap-2 mb-2.5">
                        <Truck className="w-4 h-4 text-rustRed" />
                        <span className="font-label text-[11px] uppercase tracking-[0.2em] font-semibold text-rustRed">
                          Printed &amp; Physical Editions
                        </span>
                      </div>
                      <div className="space-y-3">
                        {physicalItems.map((item) => (
                          <div
                            key={item.variant_id}
                            className="flex gap-3 p-3 rounded-2xl bg-white/80 border border-roseDust"
                          >
                            <img
                              src={item.image}
                              alt={item.title}
                              className="w-16 h-20 object-cover rounded-xl border border-bronzeDark/40"
                            />
                            <div className="flex-1 min-w-0">
                              <Link
                                href={`/shop/${item.slug}`}
                                onClick={() => setCartOpen(false)}
                                className="font-display text-base font-semibold text-inkPlum hover:text-rustRed truncate block"
                              >
                                {item.title}
                              </Link>
                              <p className="text-xs text-inkPlum/70">{item.variant_name}</p>
                              {item.personalization?.recipient_name && (
                                <p className="text-[11px] text-bronzeDark italic mt-0.5">
                                  For: {item.personalization.recipient_name}
                                </p>
                              )}
                              <div className="mt-2 flex items-center justify-between">
                                <span className="font-semibold text-rustRed">
                                  ₹{item.unit_price_inr * item.quantity}
                                </span>
                                <div className="flex items-center gap-1.5 border border-bronzeDark rounded-full px-2 py-0.5 bg-creamIvory">
                                  <button
                                    onClick={() => updateQty(item.variant_id, item.quantity - 1)}
                                    className="w-5 h-5 text-sm font-bold text-rustRed"
                                    aria-label="Decrease quantity"
                                  >
                                    -
                                  </button>
                                  <span className="text-xs font-semibold px-1">{item.quantity}</span>
                                  <button
                                    onClick={() => updateQty(item.variant_id, item.quantity + 1)}
                                    className="w-5 h-5 text-sm font-bold text-rustRed"
                                    aria-label="Increase quantity"
                                  >
                                    +
                                  </button>
                                </div>
                              </div>
                            </div>
                            <button
                              onClick={() => removeFromCart(item.variant_id)}
                              aria-label={`Remove ${item.title}`}
                              className="text-inkPlum/50 hover:text-rustRed self-start p-1"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </>
              )}
            </div>

            {/* Footer */}
            {cart.length > 0 && (
              <div className="p-5 bg-white/90 border-t-2 border-bronzeDark space-y-3">
                <div className="space-y-1 text-sm">
                  {digitalTotal > 0 && (
                    <div className="flex justify-between text-inkPlum/80">
                      <span>Digital Editions</span>
                      <span>₹{digitalTotal}</span>
                    </div>
                  )}
                  {physicalTotal > 0 && (
                    <div className="flex justify-between text-inkPlum/80">
                      <span>Physical Keepsakes</span>
                      <span>₹{physicalTotal}</span>
                    </div>
                  )}
                  <div className="flex justify-between font-display text-lg font-bold text-rustRed pt-1 border-t border-roseDust/50">
                    <span>Estimated Subtotal</span>
                    <span>₹{subtotal}</span>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={copyOrderSummary}
                    className="text-center py-3 rounded-full border-2 border-rustRed text-rustRed font-label text-[10px] uppercase tracking-[0.16em] hover:bg-candyPink/40 transition flex items-center justify-center gap-1.5"
                  >
                    {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                    {copied ? "Copied!" : "Copy List"}
                  </button>
                  <a
                    href="https://instagram.com/themutablemusee"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-center py-3 rounded-full foil-border-btn font-label text-[10px] uppercase tracking-[0.16em] flex items-center justify-center gap-1.5"
                  >
                    <Instagram className="w-3.5 h-3.5" />
                    DM to Order
                  </a>
                </div>
                <Link
                  href="/cart"
                  onClick={() => setCartOpen(false)}
                  className="block text-center text-xs font-label uppercase tracking-widest text-rustRed underline pt-1"
                >
                  Open Full Bag View
                </Link>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
