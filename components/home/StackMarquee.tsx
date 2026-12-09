import Image from "next/image";
import { allTech } from "@/data/stack";

export default function StackMarquee() {
  const loop = [...allTech, ...allTech];
  return (
    <div aria-hidden className="marquee-wrap overflow-hidden border-y border-line py-6 [mask-image:linear-gradient(to_right,transparent,#000_8%,#000_92%,transparent)]">
      <div className="marquee flex w-max gap-4 pr-4">
        {loop.map((t, i) => (
          <div key={i} className="flex items-center gap-3 rounded-full border border-line bg-white/[0.03] px-4 py-2">
            <Image src={t.logo} alt="" width={24} height={24} className="h-6 w-6 object-contain" />
            <span className="whitespace-nowrap text-sm text-white/70">{t.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
