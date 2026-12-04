"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useStore } from "@/components/providers/StoreProvider";

export function FlyToCartLayer() {
  const { flyParticles } = useStore();
  const [target, setTarget] = useState({ x: 900, y: 36 });

  useEffect(() => {
    const updateTarget = () => {
      const btn = document.getElementById("muse-cart-button");
      if (btn) {
        const r = btn.getBoundingClientRect();
        setTarget({ x: r.left + r.width / 2, y: r.top + r.height / 2 });
      }
    };
    updateTarget();
    window.addEventListener("resize", updateTarget);
    return () => window.removeEventListener("resize", updateTarget);
  }, [flyParticles.length]);

  return (
    <div aria-hidden="true" className="fixed inset-0 pointer-events-none z-[115]">
      <AnimatePresence>
        {flyParticles.map((p) => (
          <motion.div
            key={p.id}
            initial={{ x: p.fromX - 24, y: p.fromY - 24, scale: 1, opacity: 1 }}
            animate={{
              x: [p.fromX - 24, (p.fromX + target.x) / 2, target.x - 16],
              y: [p.fromY - 24, Math.min(p.fromY, target.y) - 90, target.y - 16],
              scale: [1, 1.15, 0.3],
              opacity: [1, 1, 0],
            }}
            transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
            className="fixed top-0 left-0 w-12 h-12 rounded-full border-2 border-bronzeDark bg-creamIvory overflow-hidden shadow-lg flex items-center justify-center"
          >
            <img src={p.image} alt="" className="w-full h-full object-cover" />
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
