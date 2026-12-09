"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Play, Plus, Smartphone } from "lucide-react";
import SpotlightCard from "@/components/ui/SpotlightCard";
import { Reveal } from "@/components/ui/Reveal";
import { hobbies } from "@/data/hobby";
import { techByName } from "@/data/stack";

const status = {
  idea: { label: "Idea", cls: "border-white/20 text-white/60" },
  building: { label: "Building", cls: "border-[#f2c46d]/40 text-[#f2c46d]" },
  using: { label: "In use", cls: "border-accent/40 text-accent" },
};

/** Accepts a full YouTube link or just the video ID. */
function youtubeId(v?: string) {
  if (!v) return null;
  const m = v.match(/(?:v=|youtu\.be\/|embed\/|shorts\/)([\w-]{11})/);
  if (m) return m[1];
  return /^[\w-]{11}$/.test(v) ? v : null;
}

export default function HobbyGrid() {
  const [open, setOpen] = useState<string | null>(null);

  return (
    <div className="grid gap-6 md:grid-cols-2">
      {hobbies.map((h, i) => {
        const isOpen = open === h.title;
        const id = youtubeId(h.youtube);
        return (
          <Reveal key={h.title} delay={(i % 2) * 0.08} className={isOpen ? "md:col-span-2" : ""}>
            <SpotlightCard className="p-7">
              <button
                type="button" aria-expanded={isOpen} aria-controls={`hobby-${i}`}
                onClick={() => setOpen(isOpen ? null : h.title)}
                className="block w-full text-left"
              >
                <div className="flex flex-wrap items-center gap-2">
                  <span className={`rounded-full border px-3 py-1 text-xs ${status[h.status].cls}`}>{status[h.status].label}</span>
                  <span className="flex items-center gap-1.5 rounded-full border border-line px-3 py-1 text-xs text-white/70">
                    <Smartphone className="h-3.5 w-3.5" /> {h.platform}
                  </span>
                  <ChevronDown className={`ml-auto h-6 w-6 text-white/40 transition duration-300 ${isOpen ? "rotate-180 text-accent" : ""}`} />
                </div>
                <h2 className="display mt-6 text-4xl md:text-5xl">{h.title}</h2>
                <p className="mt-2 text-accent">{h.tagline}</p>
                <p className="mt-4 leading-relaxed text-muted">{h.description}</p>
                <ul className="mt-6 flex flex-wrap gap-2">
                  {h.stack.map((n) => {
                    const t = techByName(n);
                    return (
                      <li key={n} className="flex items-center gap-2 rounded-lg border border-line bg-black/40 px-2.5 py-1.5 text-xs text-white/80">
                        {t && <Image src={t.logo} alt="" width={16} height={16} className="h-4 w-4 object-contain" />}{n}
                      </li>
                    );
                  })}
                </ul>
                <span className="mt-6 inline-block text-sm text-accent">{isOpen ? "Hide details" : "View details & demo"}</span>
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    id={`hobby-${i}`}
                    initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden"
                  >
                    <div className="mt-8 grid gap-8 border-t border-line pt-8 lg:grid-cols-2">
                      <div>
                        <p className="mb-3 text-sm text-white/50">{"// about this app"}</p>
                        <p className="leading-relaxed text-white/80">{h.details}</p>
                        <dl className="mt-6 grid grid-cols-2 gap-4 text-sm">
                          <div><dt className="text-white/50">Platform</dt><dd>{h.platform}</dd></div>
                          <div><dt className="text-white/50">Built with</dt><dd>{h.builtWith}</dd></div>
                          <div><dt className="text-white/50">Made for</dt><dd>Personal use</dd></div>
                          <div><dt className="text-white/50">Clients</dt><dd>None, just curiosity</dd></div>
                        </dl>
                      </div>
                      <div>
                        <p className="mb-3 text-sm text-white/50">{"// demo video"}</p>
                        {id ? (
                          <iframe
                            src={`https://www.youtube-nocookie.com/embed/${id}`}
                            title={`${h.title} demo video`}
                            loading="lazy"
                            allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                            className="aspect-video w-full rounded-xl border border-line"
                          />
                        ) : (
                          <div className="flex aspect-video w-full flex-col items-center justify-center gap-3 rounded-xl border border-dashed border-line bg-black/30 text-muted">
                            <Play className="h-10 w-10 text-accent" />
                            <p className="text-sm">Demo video coming soon</p>
                          </div>
                        )}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </SpotlightCard>
          </Reveal>
        );
      })}

      <Reveal delay={0.1}>
        <div className="flex h-full min-h-64 flex-col items-center justify-center rounded-2xl border border-dashed border-line p-7 text-center text-muted">
          <Plus className="mb-3 h-8 w-8 text-accent" />
          <p className="text-lg uppercase tracking-wide text-white">Next idea loading…</p>
          <p className="mt-1 text-sm">More experiments will land here.</p>
        </div>
      </Reveal>
    </div>
  );
}
