import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Hero from "@/components/home/Hero";
import StackMarquee from "@/components/home/StackMarquee";
import AiServer from "@/components/home/AiServer";
import ProjectsGrid from "@/components/projects/ProjectsGrid";
import ServiceList from "@/components/services/ServiceList";
import Container from "@/components/ui/Container";
import { SectionTitle } from "@/components/ui/Reveal";

export default function Home() {
  return (
    <>
      <Hero />
      <StackMarquee />

      <section className="py-24 md:py-32">
        <Container>
          <SectionTitle index="01 — services" title="What I" outline="build" />
          <ServiceList />
        </Container>
      </section>

      <section className="py-12 md:py-20">
        <Container>
          <SectionTitle index="02 — selected work" title="Latest" outline="projects" />
          <ProjectsGrid limit={6} filters={false} />
          <div className="mt-12 flex justify-center">
            <Link href="/projects" className="group flex items-center gap-2 text-accent">
              View all projects <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </Container>
      </section>

      <AiServer />
    </>
  );
}
