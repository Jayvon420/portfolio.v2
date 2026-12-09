"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, X } from "lucide-react";
import SpotlightCard from "@/components/ui/SpotlightCard";
import { Reveal } from "@/components/ui/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { projects, type Project } from "@/data/projects";
import { techByName } from "@/data/stack";

const kind = (p: Project) =>
  p.techStack.includes("WordPress") ? "WordPress" : "Full-stack";
const tabs = ["All", "WordPress", "Full-stack"] as const;

function Logos({ names, max }: { names: string[]; max: number }) {
  const found = names
    .map(techByName)
    .filter((t): t is NonNullable<typeof t> => Boolean(t));
  const unique = found.filter(
    (t, i) => found.findIndex((x) => x.name === t.name) === i,
  );
  return (
    <div className="flex items-center gap-2">
      {unique.slice(0, max).map((t) => (
        <Image
          key={t.name}
          src={t.logo}
          alt={t.name}
          title={t.name}
          width={20}
          height={20}
          className="h-5 w-5 object-contain"
        />
      ))}
      {unique.length > max && (
        <span className="text-xs text-muted">+{unique.length - max}</span>
      )}
    </div>
  );
}

export default function ProjectsGrid({
  limit,
  filters = true,
}: {
  limit?: number;
  filters?: boolean;
}) {
  const [tab, setTab] = useState<(typeof tabs)[number]>("All");
  const [selected, setSelected] = useState<Project | null>(null);

  const list = projects
    .filter((p) => tab === "All" || kind(p) === tab)
    .slice(0, limit);

  useEffect(() => {
    if (!selected) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setSelected(null);
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [selected]);

  return (
    <>
      {filters && (
        <div
          role="tablist"
          aria-label="Filter projects"
          className="mb-10 flex flex-wrap gap-2"
        >
          {tabs.map((t) => (
            <button
              key={t}
              role="tab"
              aria-selected={tab === t}
              onClick={() => setTab(t)}
              className={`rounded-full border px-4 py-1.5 text-sm transition ${tab === t ? "border-accent bg-accent text-black" : "border-line text-muted hover:border-accent/50 hover:text-white"}`}
            >
              {t}
            </button>
          ))}
          <span className="ml-auto self-center text-sm text-muted">
            {list.length} project{list.length === 1 ? "" : "s"}
          </span>
        </div>
      )}

      <motion.div
        key={tab}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
      >
        {list.map((p, i) => (
          <Reveal key={p.id} delay={(i % 3) * 0.08}>
            <button
              type="button"
              onClick={() => setSelected(p)}
              className="group block h-full w-full text-left"
              aria-label={`Open details for ${p.title}`}
            >
              <SpotlightCard className="h-full">
                <div className="relative aspect-[16/10] overflow-hidden bg-gradient-to-br from-accent/10 to-transparent">
                  <Image
                    src={p.img}
                    alt={`${p.title} screenshot`}
                    fill
                    sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw"
                    className="object-cover object-top transition duration-700 group-hover:scale-105"
                  />
                  <span className="absolute left-3 top-3 rounded-full bg-black/70 px-3 py-1 text-xs backdrop-blur">
                    {kind(p)}
                  </span>
                </div>
                <div className="p-5">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="text-2xl font-semibold uppercase tracking-wide">
                        {p.title}
                      </h3>
                      <p className="mt-1 text-sm text-accent">{p.category}</p>
                    </div>
                    <ArrowUpRight className="h-5 w-5 shrink-0 text-white/30 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" />
                  </div>
                  <div className="mt-5">
                    <Logos names={p.techStack} max={5} />
                  </div>
                </div>
              </SpotlightCard>
            </button>
          </Reveal>
        ))}
      </motion.div>

      <AnimatePresence>
        {selected && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={selected.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-[60] flex items-end justify-center overflow-y-auto bg-black/80 p-4 backdrop-blur-md md:items-center"
          >
            <motion.div
              initial={{ y: 40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 40, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative my-8 w-full max-w-3xl overflow-hidden rounded-2xl border border-line bg-panel"
            >
              <button
                onClick={() => setSelected(null)}
                aria-label="Close"
                className="absolute right-3 top-3 z-10 rounded-full bg-black/70 p-2 hover:text-accent"
              >
                <X size={20} />
              </button>
              <div className="relative aspect-[16/9] bg-gradient-to-br from-accent/10 to-transparent">
                <Image
                  src={selected.img}
                  alt={`${selected.title} screenshot`}
                  fill
                  sizes="768px"
                  className="object-cover object-top"
                />
              </div>
              <div className="p-6 md:p-8">
                <p className="text-sm text-accent">{selected.category}</p>
                <h3 className="display mt-2 text-5xl">{selected.title}</h3>
                <p className="mt-5 leading-relaxed text-muted">
                  {selected.description}
                </p>
                <p className="mb-3 mt-8 text-sm text-white/50">
                  {"// built with"}
                </p>
                <ul className="flex flex-wrap gap-2">
                  {selected.techStack.map((name) => {
                    const t = techByName(name);
                    return (
                      <li
                        key={name}
                        className="flex items-center gap-2 rounded-lg border border-line bg-black/40 px-2.5 py-1.5 text-xs text-white/80"
                      >
                        {t && (
                          <Image
                            src={t.logo}
                            alt=""
                            width={16}
                            height={16}
                            className="h-4 w-4 object-contain"
                          />
                        )}
                        {name}
                      </li>
                    );
                  })}
                </ul>
                <div className="mt-8">
                  <ButtonLink href={selected.link} external>
                    Visit live site <ArrowUpRight className="h-4 w-4" />
                  </ButtonLink>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
