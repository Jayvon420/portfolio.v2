import SpotlightCard from "@/components/ui/SpotlightCard";
import { Reveal } from "@/components/ui/Reveal";
import { process } from "@/data/services";

export default function Process() {
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {process.map((s, i) => (
        <Reveal key={s.title} delay={i * 0.08}>
          <SpotlightCard className="h-full p-6">
            <span className="display text-6xl text-white/10">0{i + 1}</span>
            <h3 className="mt-4 text-2xl font-semibold uppercase tracking-wide">{s.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">{s.text}</p>
          </SpotlightCard>
        </Reveal>
      ))}
    </div>
  );
}
