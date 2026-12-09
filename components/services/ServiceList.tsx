"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Check } from "lucide-react";
import { services } from "@/data/services";
import { techByName } from "@/data/stack";

export default function ServiceList() {
  const [open, setOpen] = useState(0);

  return (
    <ul className="border-t border-line">
      {services.map((s, i) => {
        const active = open === i;
        return (
          <li key={s.title} className="border-b border-line">
            <button
              type="button" aria-expanded={active} aria-controls={`service-${i}`}
              onClick={() => setOpen(active ? -1 : i)}
              className="group flex w-full items-center gap-4 py-7 text-left md:gap-8 md:py-9"
            >
              <span className="w-8 text-sm text-accent md:w-12">0{i + 1}</span>
              <span className={`display flex-1 text-[clamp(1.75rem,4.8vw,4rem)] transition-colors duration-300 ${active ? "text-white" : "text-white/35 group-hover:text-white/70"}`}>
                {s.title}
              </span>
              <ArrowUpRight className={`h-7 w-7 shrink-0 transition duration-300 ${active ? "rotate-45 text-accent" : "text-white/30"}`} />
            </button>

            <AnimatePresence initial={false}>
              {active && (
                <motion.div
                  id={`service-${i}`}
                  initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <div className="grid gap-8 pb-10 md:grid-cols-2 md:pl-20">
                    <div>
                      <p className="text-lg leading-relaxed text-muted">{s.desc}</p>
                      <ul className="mt-6 space-y-2">
                        {s.points.map((p) => (
                          <li key={p} className="flex items-start gap-3 text-white/80"><Check className="mt-1 h-4 w-4 shrink-0 text-accent" />{p}</li>
                        ))}
                      </ul>
                    </div>
                    <ul className="flex flex-wrap content-start gap-3">
                      {s.stack.map((name) => {
                        const t = techByName(name);
                        return t ? (
                          <li key={name} className="flex items-center gap-3 rounded-xl border border-line bg-white/[0.03] px-4 py-3">
                            <Image src={t.logo} alt="" width={28} height={28} className="h-7 w-7 object-contain" />
                            <span className="text-sm">{name}</span>
                          </li>
                        ) : null;
                      })}
                    </ul>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </li>
        );
      })}
    </ul>
  );
}
