import Link from "next/link";
import { Github, Facebook, Send, MessageCircle, Mail, ArrowUpRight } from "lucide-react";
import Container from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { nav, site } from "@/data/site";

const socials = [
  { href: site.socials.github, label: "GitHub", Icon: Github },
  { href: site.socials.facebook, label: "Facebook", Icon: Facebook },
  { href: site.socials.telegram, label: "Telegram", Icon: Send },
  { href: site.socials.messenger, label: "Messenger", Icon: MessageCircle },
  { href: `mailto:${site.email}`, label: "Email", Icon: Mail },
];

export function Footer() {
  return (
    <footer className="mt-24 border-t border-line">
      <Container className="py-20 md:py-28">
        <p className="mb-6 text-sm text-accent">{"// 04 — contact"}</p>
        <h2 className="display text-[clamp(3rem,10vw,8.5rem)]">
          Have an idea?<br /><span className="outline-text">Let’s build it.</span>
        </h2>
        <div className="mt-10 flex flex-wrap items-center gap-4">
          <ButtonLink href="/contact">Start a project <ArrowUpRight className="h-4 w-4" /></ButtonLink>
          <a href={`mailto:${site.email}`} className="text-muted underline-offset-4 hover:text-white hover:underline">{site.email}</a>
        </div>

        <div className="mt-20 flex flex-col gap-8 border-t border-line pt-8 md:flex-row md:items-center md:justify-between">
          <nav className="flex flex-wrap gap-6 text-sm text-muted">
            {[{ href: "/", label: "Home" }, ...nav, { href: "/contact", label: "Contact" }].map((l) => (
              <Link key={l.href} href={l.href} className="hover:text-white">{l.label}</Link>
            ))}
          </nav>
          <div className="flex gap-3">
            {socials.map(({ href, label, Icon }) => (
              <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label}
                className="rounded-full border border-line p-3 text-muted transition hover:border-accent/60 hover:text-accent">
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>
        <p className="mt-8 text-xs text-muted">© {new Date().getFullYear()} {site.name}. Built with Next.js.</p>
      </Container>
    </footer>
  );
}
