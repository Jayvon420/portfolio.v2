import Container from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { ChatUI } from "@/components/home/ChatUI";

const points = [
  "Ubuntu server hosting AI services",
  "Qwen 2.5 0.5B via Ollama for performance",
  "Secure access using Cloudflare Tunnel",
  "Docker-based deployment",
  "Real-time responsive chat interface",
];

export default function AiServer() {
  return (
    <section className="py-24 md:py-32">
      <Container>
        <div className="grid items-center gap-14 lg:grid-cols-2">
          <Reveal className="flex justify-center lg:justify-start"><ChatUI /></Reveal>
          <Reveal delay={0.1}>
            <p className="mb-4 text-sm text-accent">{"// 03 — ai project"}</p>
            <h2 className="display text-[clamp(2.5rem,6vw,5rem)]">My own <span className="outline-text">local AI server</span></h2>
            <p className="mt-8 text-lg leading-relaxed text-muted">
              I built and deployed my own self-hosted AI system using <span className="text-accent">Ollama</span> running inside Docker on my Ubuntu server.
              It runs the <span className="text-accent">Qwen 2.5 0.5B</span> model, providing lightweight AI responses through a custom chat interface, connected via a{" "}
              <span className="text-accent">Cloudflare Tunnel</span> so my Next.js app can talk to it remotely. Try it on the left.
            </p>
            <ul className="mt-8 space-y-3 text-muted">
              {points.map((p) => (
                <li key={p} className="flex items-start gap-3"><span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />{p}</li>
              ))}
            </ul>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
