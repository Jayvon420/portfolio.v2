"use client";

import { useState, useRef, useEffect } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

type Message = { role: "user" | "assistant"; content: string; joke?: boolean };

// What the chat says when my AI server is offline (1st, 2nd, then every time after)
const COFFEE = [
  "Just kidding! If you want to use my local AI server, buy me some coffee ☕",
  "Buy me coffee.",
  "BUY MEEEE COFFEE PLEASE !!!",
];

export function ChatUI() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const fails = useRef(0);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, loading]);

  const send = async () => {
    const text = input.trim();
    if (!text || loading) return;
    const conversation: Message[] = [...messages, { role: "user", content: text }];
    setMessages(conversation);
    setInput("");
    setLoading(true);
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: conversation.filter((m) => !m.joke) }),
      });
      const data: { reply?: string; error?: string } = await res.json();
      if (!res.ok) throw new Error(data.error || "AI server request failed.");
      if (!data.reply) throw new Error("AI returned an empty response.");
      fails.current = 0;
      setMessages((p) => [...p, { role: "assistant", content: data.reply! }]);
    } catch {
      fails.current += 1;
      setMessages((p) => [...p, { role: "assistant", content: COFFEE[Math.min(fails.current - 1, COFFEE.length - 1)], joke: true }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex h-[560px] w-full max-w-[480px] flex-col overflow-hidden rounded-xl border border-line bg-black/70 shadow-[0_0_60px_-20px_rgba(8,214,101,0.4)]">
      <div className="flex items-center gap-2 border-b border-line px-4 py-3">
        <span className="h-3 w-3 rounded-full bg-[#ff5f57]" /><span className="h-3 w-3 rounded-full bg-[#febc2e]" /><span className="h-3 w-3 rounded-full bg-[#28c840]" />
        <span className="ml-3 text-xs text-white/50">qwen2.5:0.5b • jayvon-server</span>
      </div>

      <div ref={scrollRef} className="flex-1 space-y-4 overflow-y-auto px-4 py-4 text-sm">
        {messages.length === 0 && <p className="text-white/40">Ask me anything. This runs on my own Ubuntu server.</p>}
        {messages.map((m, i) => (
          <div key={i} className="flex gap-3">
            <span className={`shrink-0 ${m.role === "user" ? "text-[#f2c46d]" : "text-accent"}`}>{m.role === "user" ? "you ›" : "ai ›"}</span>
            <div className="min-w-0 flex-1 break-words text-gray-200">
              <ReactMarkdown
                remarkPlugins={[remarkGfm]}
                components={{
                  p: ({ children }) => <p className="mb-2 leading-relaxed last:mb-0">{children}</p>,
                  code: ({ className, children }) =>
                    className ? <code className="block overflow-x-auto rounded bg-white/5 p-3 text-xs">{children}</code>
                              : <code className="rounded bg-white/10 px-1 py-0.5 text-xs">{children}</code>,
                }}
              >{m.content}</ReactMarkdown>
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex gap-3 text-accent"><span>ai ›</span><span className="caret inline-block h-4 w-2 translate-y-0.5 bg-accent" aria-label="AI is thinking" /></div>
        )}
      </div>

      <div className="flex items-center gap-2 border-t border-line p-3">
        <span className="pl-1 text-[#f2c46d]">›</span>
        <input
          value={input} onChange={(e) => setInput(e.target.value)} disabled={loading} aria-label="Message" placeholder="Type your message..."
          onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); send(); } }}
          className="flex-1 bg-transparent text-sm text-white outline-none placeholder:text-white/30"
        />
        <button onClick={send} disabled={loading || !input.trim()} className="rounded-full bg-accent px-4 py-1.5 text-sm font-medium text-black transition hover:bg-accent-soft disabled:opacity-40">Send</button>
      </div>
    </div>
  );
}
