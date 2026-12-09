import type { Metadata } from "next";
import Container from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/Reveal";
import HobbyGrid from "@/components/hobby/HobbyGrid";

export const metadata: Metadata = { title: "Hobby Lab" };

export default function HobbyPage() {
  return (
    <>
      <PageHeader
        index="04" label="hobby lab" line1="Built for" line2="fun"
        intro="Side projects where I experiment, learn and build things I wish existed. No clients, just curiosity. Every app here is built with Expo and runs on Android as an APK, made for my own personal use."
      />
      <section className="pb-12"><Container><HobbyGrid /></Container></section>
    </>
  );
}
