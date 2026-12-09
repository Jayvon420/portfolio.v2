import type { Metadata } from "next";
import {
  Mail,
  Send,
  Facebook,
  MessageCircle,
  Github,
  type LucideIcon,
} from "lucide-react";
import Container from "@/components/ui/Container";
import { PageHeader, Reveal } from "@/components/ui/Reveal";
import ContactForm from "@/components/contact/ContactForm";
import { site } from "@/data/site";

export const metadata: Metadata = { title: "Contact" };

function Item({
  icon: Icon,
  label,
  value,
  link,
}: {
  icon: LucideIcon;
  label: string;
  value: string;
  link: string;
}) {
  return (
    <a
      href={link}
      target="_blank"
      rel="noopener noreferrer"
      className="flex items-center gap-4 rounded-xl border border-line bg-white/[0.03] p-4 transition hover:-translate-y-0.5 hover:border-accent/50"
    >
      <div className="rounded-lg bg-accent/10 p-3">
        <Icon className="h-5 w-5 text-accent" />
      </div>
      <div>
        <p className="text-sm font-medium">{label}</p>
        <p className="text-xs text-muted">{value}</p>
      </div>
    </a>
  );
}

export default function ContactPage() {
  return (
    <>
      <PageHeader
        index="05"
        label="contact"
        line1="Let’s"
        line2="talk"
        intro="Tell me about your project, or just say hello. I read every message."
      />
      <section className="pb-12">
        <Container>
          <div className="grid gap-14 lg:grid-cols-2">
            <Reveal>
              <h2 className="mb-6 text-2xl uppercase tracking-wide">
                Social & contact
              </h2>
              <div className="space-y-4">
                <Item
                  icon={Mail}
                  label="Email"
                  value={site.email}
                  link={`mailto:${site.email}`}
                />
                <Item
                  icon={Send}
                  label="Telegram"
                  value="t.me/@jayvon420"
                  link={site.socials.telegram}
                />
                <Item
                  icon={MessageCircle}
                  label="Messenger"
                  value="Chat on Messenger"
                  link={site.socials.messenger}
                />
                <Item
                  icon={Facebook}
                  label="Facebook"
                  value="Facebook Profile"
                  link={site.socials.facebook}
                />
                <Item
                  icon={Github}
                  label="GitHub"
                  value="github.com/Jayvon420"
                  link={site.socials.github}
                />
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="mb-6 text-2xl uppercase tracking-wide">
                Send a message
              </h2>
              <ContactForm />
            </Reveal>
          </div>
        </Container>
      </section>
    </>
  );
}
