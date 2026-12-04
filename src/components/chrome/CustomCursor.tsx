"use client";

import React, { useEffect, useState } from "react";

interface Sparkle {
  id: number;
  x: number;
  y: number;
}

export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [mode, setMode] = useState<"default" | "view">("default");
  const [sparkles, setSparkles] = useState<Sparkle[]>([]);

  useEffect(() => {
    const isTouch = window.matchMedia("(pointer: coarse)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (isTouch || reduced) return;
    setEnabled(true);

    let lastSparkle = 0;
    const onMove = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY });
      const target = e.target as HTMLElement | null;
      const viewCard = target?.closest?.('[data-cursor="view"]');
      setMode(viewCard ? "view" : "default");

      const now = Date.now();
      if (now - lastSparkle > 75) {
        lastSparkle = now;
        const id = now + Math.random();
        setSparkles((prev) => [...prev.slice(-7), { id, x: e.clientX, y: e.clientY }]);
        setTimeout(() => {
          setSparkles((prev) => prev.filter((s) => s.id !== id));
        }, 420);
      }
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  if (!enabled) return null;

  return (
    <div aria-hidden="true" className="fixed inset-0 pointer-events-none z-[110]">
      {sparkles.map((s) => (
        <span
          key={s.id}
          style={{ left: s.x, top: s.y }}
          className="fixed -translate-x-1/2 -translate-y-1/2 text-bronzeLight text-[10px] opacity-80 animate-ping"
        >
          ✦
        </span>
      ))}
      <div
        style={{
          transform: `translate3d(${pos.x}px, ${pos.y}px, 0) translate(-50%, -50%)`,
        }}
        className={`fixed top-0 left-0 rounded-full flex items-center justify-center transition-all duration-150 ease-out border-2 border-bronzeDark bg-creamIvory/90 shadow-md ${
          mode === "view" ? "w-14 h-14 scale-100" : "w-5 h-5 scale-100"
        }`}
      >
        {mode === "view" && (
          <span className="font-label text-[9px] font-semibold uppercase tracking-[0.2em] text-rustRed">
            view
          </span>
        )}
      </div>
    </div>
  );
}
