import type { Metadata } from "next";
import Container from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/Reveal";
import ProjectsGrid from "@/components/projects/ProjectsGrid";
import { projects } from "@/data/projects";

export const metadata: Metadata = { title: "Projects" };

export default function ProjectsPage() {
  return (
    <>
      <PageHeader index="03" label="projects" line1="Selected" line2="work"
        intro={`${projects.length} real systems and production platforms. Click any project for details and the tools behind it.`} />
      <section className="pb-12"><Container><ProjectsGrid /></Container></section>
    </>
  );
}
