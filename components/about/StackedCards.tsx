"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { motion, AnimatePresence, type PanInfo } from "framer-motion";
import { X, ChevronLeft, ChevronRight, Images } from "lucide-react";

const rest = [{ x: -26, y: 0, r: -6 }, { x: 0, y: 0, r: 0 }, { x: 26, y: 0, r: 6 }];
const fan = [{ x: -80, y: 8, r: -12 }, { x: 0, y: -10, r: 0 }, { x: 80, y: 8, r: 12 }];
const slide = {
  enter: (d: number) => ({ x: d > 0 ? 80 : -80, opacity: 0 }),
  center: { x: 0, opacity: 1 },
  exit: (d: number) => ({ x: d > 0 ? -80 : 80, opacity: 0 }),
};

export default function StackedCards({ images }: { images: string[] }) {
  const [hover, setHover] = useState(false);
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(0);
  const [dir, setDir] = useState(1);
  const total = images.length;

  const go = useCallback((d: number) => { setDir(d); setIndex((i) => (i + d + total) % total); }, [total]);
  const openAt = (i: number) => { setDir(1); setIndex(i); setOpen(true); };

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", onKey); document.body.style.overflow = prev; };
  }, [open, go]);

  const shown = images.slice(0, 3);
  const slots = shown.length === 1 ? [1] : shown.length === 2 ? [0, 2] : [0, 1, 2];

  return (
    <>
      <div className="relative flex h-64 w-full items-center justify-center" onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}>
        {shown.map((img, i) => {
          const slot = slots[i];
          const p = (hover ? fan : rest)[slot];
          return (
            <motion.button
              key={img} type="button" onClick={() => openAt(i)} aria-label={`Open photo ${i + 1} of ${total}`}
              animate={{ x: p.x, y: p.y, rotate: p.r }} whileHover={{ scale: 1.04 }}
              transition={{ type: "spring", stiffness: 200, damping: 22 }}
              className="absolute -mt-6 aspect-[4/3] w-44 sm:w-52 md:w-60" style={{ zIndex: slot === 1 ? 10 : slot }}
            >
              <Image src={img} alt="" fill sizes="240px" className="rounded-xl border border-white/15 bg-panel object-cover shadow-2xl" />
            </motion.button>
          );
        })}
        <button type="button" onClick={() => openAt(0)}
          className="absolute bottom-0 z-20 flex items-center gap-2 rounded-full border border-line bg-black/70 px-3 py-1.5 text-xs text-gray-200 backdrop-blur transition hover:border-accent/60 hover:text-accent">
          <Images className="h-3.5 w-3.5" /> View {total} photo{total === 1 ? "" : "s"}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div role="dialog" aria-modal="true" aria-label="Photo viewer"
            className="fixed inset-0 z-[60] flex flex-col bg-black/90 backdrop-blur-md"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(false)}>
            <div className="flex items-center justify-between p-4 text-sm text-white/70" onClick={(e) => e.stopPropagation()}>
              <span>{index + 1} / {total}</span>
              <button type="button" onClick={() => setOpen(false)} aria-label="Close" className="rounded-full p-2 hover:text-accent"><X size={24} /></button>
            </div>

            <div className="relative flex-1 overflow-hidden">
              <AnimatePresence initial={false} custom={dir} mode="popLayout">
                <motion.div key={index} custom={dir} variants={slide} initial="enter" animate="center" exit="exit" transition={{ duration: 0.3 }}
                  drag="x" dragConstraints={{ left: 0, right: 0 }} dragElastic={0.2}
                  onDragEnd={(_, info: PanInfo) => { if (info.offset.x < -80) go(1); else if (info.offset.x > 80) go(-1); }}
                  className="absolute inset-0 px-4 md:px-24" onClick={(e) => e.stopPropagation()}>
                  <div className="relative h-full w-full">
                    <Image src={images[index]} alt={`Photo ${index + 1} of ${total}`} fill sizes="100vw" className="object-contain" />
                  </div>
                </motion.div>
              </AnimatePresence>
              {total > 1 && (
                <>
                  <button type="button" aria-label="Previous photo" onClick={(e) => { e.stopPropagation(); go(-1); }}
                    className="absolute left-3 top-1/2 z-10 hidden -translate-y-1/2 rounded-full bg-black/50 p-2 hover:text-accent md:block"><ChevronLeft size={32} /></button>
                  <button type="button" aria-label="Next photo" onClick={(e) => { e.stopPropagation(); go(1); }}
                    className="absolute right-3 top-1/2 z-10 hidden -translate-y-1/2 rounded-full bg-black/50 p-2 hover:text-accent md:block"><ChevronRight size={32} /></button>
                </>
              )}
            </div>

            {total > 1 && (
              <div className="flex overflow-x-auto p-4" onClick={(e) => e.stopPropagation()}>
                <div className="mx-auto flex gap-2">
                  {images.map((img, i) => (
                    <button key={img} type="button" aria-label={`Go to photo ${i + 1}`}
                      onClick={() => { setDir(i > index ? 1 : -1); setIndex(i); }}
                      ref={i === index ? (el) => el?.scrollIntoView({ inline: "center", block: "nearest", behavior: "smooth" }) : undefined}
                      className={`relative h-14 w-20 shrink-0 overflow-hidden rounded-md transition ${i === index ? "opacity-100 ring-2 ring-accent" : "opacity-40 hover:opacity-80"}`}>
                      <Image src={img} alt="" fill sizes="80px" className="object-cover" />
                    </button>
                  ))}
                </div>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
