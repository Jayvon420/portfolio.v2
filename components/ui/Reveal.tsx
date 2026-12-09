"use client";

import { motion, useReducedMotion } from "framer-motion";
import Container from "@/components/ui/Container";

export function Reveal({ children, delay = 0, className }: { children: React.ReactNode; delay?: number; className?: string }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

/** Page title: huge solid line + huge outlined line */
export function PageHeader({
  index, label, line1, line2, intro,
}: { index: string; label: string; line1: string; line2: string; intro?: string }) {
  return (
    <header className="relative pb-16 pt-36 md:pb-24 md:pt-48">
      <Container>
        <Reveal>
          <p className="mb-6 text-sm tracking-wide text-accent">{`// ${index} — ${label}`}</p>
          <h1 className="display text-[clamp(3.5rem,12vw,10.5rem)]">
            {line1}
            <br />
            <span className="outline-text">{line2}</span>
          </h1>
          {intro && <p className="mt-8 max-w-2xl text-lg leading-relaxed text-muted">{intro}</p>}
        </Reveal>
      </Container>
    </header>
  );
}

/** Section title inside a page */
export function SectionTitle({ index, title, outline }: { index: string; title: string; outline?: string }) {
  return (
    <Reveal className="mb-12 md:mb-16">
      <p className="mb-4 text-sm tracking-wide text-accent">{`// ${index}`}</p>
      <h2 className="display text-[clamp(2.5rem,7vw,5.5rem)]">
        {title} {outline && <span className="outline-text">{outline}</span>}
      </h2>
    </Reveal>
  );
}
