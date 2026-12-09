"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Globe } from "lucide-react";
import SpotlightCard from "@/components/ui/SpotlightCard";
import { skills } from "@/data/skills";

export default function Skills() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {skills.map((s, i) => (
        <SpotlightCard key={s.name} className="p-5">
          <div className="mb-4 flex items-center gap-3">
            {s.logo ? (
              <Image src={`/logos/${s.logo}.svg`} alt="" width={32} height={32} className="h-8 w-8 object-contain" />
            ) : (
              <Globe className="h-8 w-8 text-accent" />
            )}
            <span className="flex-1 text-lg uppercase tracking-wide">{s.name}</span>
            <span className="text-sm text-muted">{s.level}%</span>
          </div>
          <div className="h-1.5 overflow-hidden rounded-full bg-white/10">
            <motion.div
              className="h-full rounded-full bg-accent"
              initial={{ width: 0 }} whileInView={{ width: `${s.level}%` }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.9, delay: (i % 3) * 0.1, ease: "easeOut" }}
            />
          </div>
        </SpotlightCard>
      ))}
    </div>
  );
}
