import type { Metadata } from "next";
import Image from "next/image";
import Container from "@/components/ui/Container";
import { PageHeader, Reveal, SectionTitle } from "@/components/ui/Reveal";
import Skills from "@/components/about/Skills";
import JourneyTimeline from "@/components/about/JourneyTimeline";
import { educationTimeline, workTimeline } from "@/data/journey";
import { site } from "@/data/site";

export const metadata: Metadata = { title: "About" };

export default function AboutPage() {
  return (
    <>
      <PageHeader index="01" label="about" line1="The developer" line2="behind it"
        intro="From Computer System Servicing student to real-world developer. This is my journey across education and industry." />

      <section className="pb-24">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-[auto_1fr] lg:gap-20">
            <Reveal className="mx-auto">
              <div className="relative">
                <div className="absolute inset-0 animate-pulse rounded-full bg-accent/20 shadow-[0_0_25px_#08D665,0_0_60px_#08D665]" />
                <Image src="/von-pics.png" alt={`Portrait of ${site.name}`} width={380} height={380} priority
                  className="relative h-[240px] w-[240px] rounded-full object-cover sm:h-[320px] sm:w-[320px] lg:h-[380px] lg:w-[380px]" />
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="text-sm text-accent">{`// ${site.location}`}</p>
              <h2 className="display mt-3 text-[clamp(2.25rem,5vw,4.25rem)]">I’m {site.name}</h2>
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">
                I’m a passionate developer focused on building modern, scalable, and user-friendly applications. I enjoy turning ideas into real digital
                experiences using clean and efficient code, from WordPress sites for businesses to full-stack platforms and my own self-hosted AI server.
              </p>
            </Reveal>
          </div>
        </Container>
      </section>

      <section className="py-16 md:py-24">
        <Container>
          <SectionTitle index="skills" title="My" outline="skills" />
          <Skills />
        </Container>
      </section>

      <section className="py-16 md:py-24"><Container><JourneyTimeline index="experience" title="Work" outline="experience" items={workTimeline} /></Container></section>
      <section className="py-16 md:py-24"><Container><JourneyTimeline index="education" title="Education &" outline="early journey" items={educationTimeline} /></Container></section>
    </>
  );
}
