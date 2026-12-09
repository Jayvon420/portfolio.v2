import type { Metadata } from "next";
import Container from "@/components/ui/Container";
import { PageHeader, SectionTitle } from "@/components/ui/Reveal";
import ServiceList from "@/components/services/ServiceList";
import Process from "@/components/services/Process";
import TechGrid from "@/components/services/TechGrid";

export const metadata: Metadata = { title: "Services" };

export default function ServicesPage() {
  return (
    <>
      <PageHeader index="02" label="services" line1="What I" line2="can build"
        intro="From business websites to full custom systems. Pick a service to see what’s included." />
      <section className="pb-20"><Container><ServiceList /></Container></section>
      <section className="py-20"><Container><SectionTitle index="process" title="How I" outline="work" /><Process /></Container></section>
      <section className="py-20"><Container><SectionTitle index="stack" title="Tools I" outline="use" /><TechGrid /></Container></section>
    </>
  );
}
