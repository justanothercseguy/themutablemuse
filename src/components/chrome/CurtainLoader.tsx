"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export function CurtainLoader() {
  const [visible, setVisible] = useState(false);
  const [parting, setParting] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;
    const seen = sessionStorage.getItem("muse_curtain_seen");
    if (seen) return;

    sessionStorage.setItem("muse_curtain_seen", "1");
    setVisible(true);

    const t1 = setTimeout(() => setParting(true), 1250);
    const t2 = setTimeout(() => setVisible(false), 2000);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <div
          aria-hidden="true"
          className="fixed inset-0 z-[120] pointer-events-none flex overflow-hidden"
        >
          {/* Left Curtain */}
          <motion.div
            initial={{ x: 0 }}
            animate={{ x: parting ? "-102%" : 0 }}
            transition={{ duration: 0.72, ease: [0.77, 0, 0.175, 1] }}
            className="w-1/2 h-full bg-candy-stripes border-r-4 border-bronzeDark shadow-2xl"
          />
          {/* Right Curtain */}
          <motion.div
            initial={{ x: 0 }}
            animate={{ x: parting ? "102%" : 0 }}
            transition={{ duration: 0.72, ease: [0.77, 0, 0.175, 1] }}
            className="w-1/2 h-full bg-candy-stripes border-l-4 border-bronzeDark shadow-2xl"
          />

          {/* Center Writing Logo Medallion */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: parting ? 0 : 1, scale: parting ? 1.08 : 1 }}
            transition={{ duration: 0.45 }}
            className="fixed inset-0 flex items-center justify-center p-6"
          >
            <div className="pill-card px-8 py-7 md:px-14 md:py-10 text-center max-w-md w-full">
              <p className="font-label text-[11px] uppercase tracking-[0.28em] text-creamIvory mb-2">
                A Story By Design
              </p>
              <svg viewBox="0 0 420 96" className="w-full h-20 overflow-visible">
                <defs>
                  <linearGradient id="curtainFoil" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#F3EBDD" />
                    <stop offset="50%" stopColor="#F7D9B1" />
                    <stop offset="100%" stopColor="#D9A066" />
                  </linearGradient>
                </defs>
                <motion.text
                  x="210"
                  y="62"
                  textAnchor="middle"
                  className="font-script text-[48px]"
                  fill="url(#curtainFoil)"
                  stroke="#F3EBDD"
                  strokeWidth="1.2"
                  initial={{ strokeDasharray: 600, strokeDashoffset: 600, fillOpacity: 0 }}
                  animate={{ strokeDashoffset: 0, fillOpacity: 1 }}
                  transition={{ duration: 1.05, ease: "easeInOut" }}
                >
                  The Mutable Muse
                </motion.text>
              </svg>
              <div className="mt-2 flex items-center justify-center gap-2">
                {[1, 2, 3, 4, 5].map((n) => (
                  <motion.span
                    key={n}
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.15 * n, type: "spring" }}
                    className="w-3.5 h-3.5 rounded-full bg-creamIvory border border-bronzeDark inline-block"
                  />
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
