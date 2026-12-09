import Image from "next/image";
import { Reveal } from "@/components/ui/Reveal";
import { stackGroups } from "@/data/stack";

export default function TechGrid() {
  return (
    <div className="space-y-12">
      {stackGroups.map((g) => (
        <Reveal key={g.title} className="grid gap-5 lg:grid-cols-[220px_1fr]">
          <div>
            <h3 className="text-xl font-medium uppercase tracking-wide">{g.title}</h3>
            <p className="text-sm text-muted">{g.note}</p>
          </div>
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            {g.items.map((t) => (
              <li key={t.name} className="group flex flex-col items-center gap-3 rounded-xl border border-line bg-white/[0.03] p-5 transition duration-300 hover:-translate-y-1 hover:border-accent/50 hover:bg-white/[0.06] hover:shadow-[0_16px_40px_-20px_rgba(8,214,101,0.5)]">
                <Image src={t.logo} alt="" width={40} height={40} className="h-10 w-10 object-contain transition duration-300 group-hover:scale-110" />
                <span className="text-center text-sm text-white/80">{t.name}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      ))}
    </div>
  );
}
