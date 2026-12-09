"use client";

import { useRef } from "react";

/** Card with a soft green glow that follows the cursor. */
export default function SpotlightCard({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const onMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - r.left}px`);
    el.style.setProperty("--my", `${e.clientY - r.top}px`);
  };
  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      className={`spotlight relative overflow-hidden rounded-2xl border border-line bg-panel transition-colors duration-300 hover:border-accent/40 ${className}`}
    >
      {children}
    </div>
  );
}
