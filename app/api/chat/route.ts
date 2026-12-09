import { NextResponse } from "next/server";

export const runtime = "nodejs";

const OLLAMA_URL = process.env.OLLAMA_BASE_URL;
const MODEL = "qwen2.5:0.5b";

type ChatMessage = { role: "user" | "assistant"; content: string };

const isChatMessage = (v: unknown): v is ChatMessage => {
  if (typeof v !== "object" || v === null) return false;
  const m = v as Record<string, unknown>;
  return (m.role === "user" || m.role === "assistant") && typeof m.content === "string";
};

const fail = (error: string, status: number) => NextResponse.json({ error }, { status });

export async function POST(req: Request) {
  try {
    if (!OLLAMA_URL) {
      console.error("OLLAMA_BASE_URL is not configured.");
      return fail("AI server configuration is missing.", 500);
    }

    const body: unknown = await req.json();
    if (typeof body !== "object" || body === null || !("messages" in body) || !Array.isArray(body.messages)) {
      return fail("Invalid conversation format.", 400);
    }
    if (body.messages.length === 0 || body.messages.length > 100) return fail("Invalid number of messages.", 400);

    const messages: ChatMessage[] = body.messages
      .filter(isChatMessage)
      .slice(-20)
      .map((m) => ({ role: m.role, content: m.content.trim().slice(0, 8000) }))
      .filter((m) => m.content.length > 0);

    if (messages.length === 0 || messages[messages.length - 1].role !== "user") return fail("Invalid conversation messages.", 400);

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 120000);
    let res: Response;
    try {
      res = await fetch(`${OLLAMA_URL.replace(/\/+$/, "")}/api/chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ model: MODEL, messages, stream: false }),
        signal: controller.signal,
        cache: "no-store",
      });
    } finally {
      clearTimeout(timeout);
    }

    if (!res.ok) {
      console.error("Ollama API error:", res.status, await res.text());
      return fail("AI server returned an error. Please try again.", 502);
    }

    const data: { message?: { content?: string } } = await res.json();
    const reply = data.message?.content;
    if (typeof reply !== "string" || !reply.trim()) return fail("AI returned an empty response.", 502);

    return NextResponse.json({ reply });
  } catch (err) {
    console.error("AI fetch error:", err);
    const timeout = err instanceof Error && err.name === "AbortError";
    return fail(timeout ? "AI is taking too long to respond. Please try again." : "AI temporarily unavailable. Please try again.", timeout ? 504 : 500);
  }
}
