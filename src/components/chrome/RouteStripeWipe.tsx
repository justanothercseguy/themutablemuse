"use client";

import React, { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";

export function RouteStripeWipe() {
  const pathname = usePathname();
  const [wiping, setWiping] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;
    setWiping(true);
    const t = setTimeout(() => setWiping(false), 380);
    return () => clearTimeout(t);
  }, [pathname]);

  return (
    <AnimatePresence>
      {wiping && (
        <motion.div
          aria-hidden="true"
          initial={{ scaleX: 1, originX: 1 }}
          animate={{ scaleX: 0, originX: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.36, ease: [0.65, 0, 0.35, 1] }}
          className="fixed inset-0 z-[105] bg-candy-stripes pointer-events-none opacity-85"
        />
      )}
    </AnimatePresence>
  );
}
