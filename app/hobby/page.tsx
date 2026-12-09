import type { Metadata } from "next";
import Image from "next/image";
import { Plus, ArrowUpRight, Github } from "lucide-react";
import Container from "@/components/ui/Container";
import { PageHeader, Reveal } from "@/components/ui/Reveal";
import SpotlightCard from "@/components/ui/SpotlightCard";
import { hobbies } from "@/data/hobby";
import { techByName } from "@/data/stack";

export const metadata: Metadata = { title: "Hobby Lab" };

const status = {
  idea: { label: "Idea", cls: "border-white/20 text-white/60" },
  building: { label: "Building", cls: "border-[#f2c46d]/40 text-[#f2c46d]" },
  shipped: { label: "Shipped", cls: "border-accent/40 text-accent" },
};

export default function HobbyPage() {
  return (
    <>
      <PageHeader index="04" label="hobby lab" line1="Built for" line2="fun"
        intro="Side projects where I experiment, learn and build things I wish existed. No clients, just curiosity." />
      <section className="pb-12">
        <Container>
          <div className="grid gap-6 md:grid-cols-2">
            {hobbies.map((h, i) => (
              <Reveal key={h.title} delay={(i % 2) * 0.08}>
                <SpotlightCard className="flex h-full flex-col p-7">
                  <span className={`self-start rounded-full border px-3 py-1 text-xs ${status[h.status].cls}`}>{status[h.status].label}</span>
                  <h2 className="display mt-6 text-4xl md:text-5xl">{h.title}</h2>
                  <p className="mt-2 text-accent">{h.tagline}</p>
                  <p className="mt-4 flex-1 leading-relaxed text-muted">{h.description}</p>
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
                  {(h.link || h.repo) && (
                    <div className="mt-6 flex gap-5 text-sm">
                      {h.link && <a href={h.link} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 text-accent hover:underline">Open <ArrowUpRight className="h-4 w-4" /></a>}
                      {h.repo && <a href={h.repo} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 text-muted hover:text-white"><Github className="h-4 w-4" /> Code</a>}
                    </div>
                  )}
                </SpotlightCard>
              </Reveal>
            ))}

            <Reveal delay={0.1}>
              <div className="flex h-full min-h-64 flex-col items-center justify-center rounded-2xl border border-dashed border-line p-7 text-center text-muted">
                <Plus className="mb-3 h-8 w-8 text-accent" />
                <p className="text-lg uppercase tracking-wide text-white">Next idea loading…</p>
                <p className="mt-1 text-sm">More experiments will land here.</p>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>
    </>
  );
}
