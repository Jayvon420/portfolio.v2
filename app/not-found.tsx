import Container from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <Container className="flex min-h-screen flex-col justify-center">
      <p className="mb-4 text-sm text-accent">{"// error — page not found"}</p>
      <h1 className="display text-[clamp(6rem,25vw,18rem)]"><span className="outline-text">404</span></h1>
      <div className="mt-6"><ButtonLink href="/">Back home</ButtonLink></div>
    </Container>
  );
}
