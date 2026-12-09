"use client";

import { useEffect, useRef, useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import { toast } from "sonner";

const field =
  "w-full rounded-lg border border-line bg-black/40 p-3 text-sm text-white outline-none transition placeholder:text-white/30 focus:border-accent focus:ring-1 focus:ring-accent";
const empty = { name: "", email: "", message: "", website: "" };

export default function ContactForm() {
  const [form, setForm] = useState(empty);
  const [loading, setLoading] = useState(false);
  const startedAt = useRef(0);
  useEffect(() => {
    startedAt.current = Date.now();
  }, []);

  const onChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((p) => ({ ...p, [e.target.name]: e.target.value }));

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim())
      return toast.error("Please fill all fields");
    try {
      setLoading(true);
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, startedAt: startedAt.current }),
      });
      const data: { success?: boolean; error?: string } = await res.json();
      if (!res.ok || !data.success)
        return toast.error(data.error || "Failed to send message");
      toast.success("Message sent successfully!");
      setForm(empty);
    } catch {
      toast.error("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <input
        className={field}
        name="name"
        placeholder="Your name"
        value={form.name}
        onChange={onChange}
        maxLength={100}
        required
      />
      <input
        className={field}
        type="email"
        name="email"
        placeholder="Your email"
        value={form.email}
        onChange={onChange}
        maxLength={200}
        required
      />
      <textarea
        className={field}
        name="message"
        placeholder="Tell me about your project"
        rows={6}
        value={form.message}
        onChange={onChange}
        maxLength={5000}
        required
      />
      {/* honeypot: invisible to people, bots fill it in */}
      <input
        type="text"
        name="website"
        value={form.website}
        onChange={onChange}
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="absolute -left-[9999px] h-0 w-0 opacity-0"
      />
      <button
        type="submit"
        disabled={loading}
        className="rounded-full bg-accent px-6 py-2.5 text-sm font-medium text-black transition hover:bg-accent-soft disabled:opacity-50"
      >
        {loading ? "Sending..." : "Send message"}
      </button>
      {/* <p className="text-xs text-white/40">To prevent spam, your IP address and approximate location are logged with your message.</p> */}
    </form>
  );
}
