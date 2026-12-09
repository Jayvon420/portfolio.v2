"use client";

import { useRef, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import StackedCards from "@/components/about/StackedCards";
import { Reveal, SectionTitle } from "@/components/ui/Reveal";
import type { JourneyItem } from "@/data/journey";

const ACCENT = "#08D665";

export default function JourneyTimeline({ index, title, outline, items }: { index: string; title: string; outline: string; items: JourneyItem[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 70%", "end 55%"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });

  return (
    <div>
      <SectionTitle index={index} title={title} outline={outline} />
      <div ref={ref} className="relative pl-8 md:pl-12">
        <span aria-hidden className="absolute left-[7px] top-0 h-full w-px bg-white/10 md:left-[11px]" />
        <motion.span aria-hidden className="absolute left-[7px] top-0 h-full w-px origin-top md:left-[11px]"
          style={{ scaleY, background: ACCENT, boxShadow: `0 0 12px ${ACCENT}` }} />
        <ol className="space-y-20">
          {items.map((item, i) => <Item key={item.title} item={item} flip={i % 2 === 1} />)}
        </ol>
      </div>
    </div>
  );
}

function Item({ item, flip }: { item: JourneyItem; flip: boolean }) {
  const [open, setOpen] = useState(false);
  const long = item.description.length > 300;
  const hasImages = item.images.length > 0;
  return (
    <li className="relative">
      <motion.span aria-hidden
        className="absolute -left-8 top-1 h-4 w-4 rounded-full border-2 border-ink md:-left-12 md:h-6 md:w-6"
        initial={{ scale: 0.6, backgroundColor: "#374151" }} whileInView={{ scale: 1, backgroundColor: ACCENT }}
        viewport={{ margin: "-45% 0px -45% 0px" }} transition={{ duration: 0.4 }} />
      <Reveal>
        <span className="inline-block rounded-full border border-accent/30 bg-accent/10 px-3 py-1 text-xs text-accent">{item.year}</span>
        <h3 className="mt-3 text-3xl font-semibold uppercase tracking-wide md:text-4xl">{item.title}</h3>
        <div className={`mt-6 grid items-center gap-8 ${hasImages ? "md:grid-cols-2" : "max-w-3xl"}`}>
          <div className={flip ? "md:order-2" : ""}>
            <p className={`leading-relaxed text-muted ${long && !open ? "line-clamp-5" : ""}`}>{item.description}</p>
            {long && (
              <button type="button" onClick={() => setOpen((o) => !o)} aria-expanded={open} className="mt-3 text-sm text-accent hover:underline">
                {open ? "Show less" : "Read more"}
              </button>
            )}
          </div>
          {hasImages && <div className={flip ? "md:order-1" : ""}><StackedCards images={item.images} /></div>}
        </div>
      </Reveal>
    </li>
  );
}
