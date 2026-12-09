import { Resend } from "resend";
import { rateLimit } from "@/lib/rate-limit";


const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

const header = (req: Request, k: string) => req.headers.get(k) ?? "";
const decode = (s: string) => {
  try { return decodeURIComponent(s); } catch { return s; }
};

function clientInfo(req: Request) {
  const ip = (header(req, "x-forwarded-for").split(",")[0] || header(req, "x-real-ip") || "unknown").trim();
  return {
    ip,
    city: decode(header(req, "x-vercel-ip-city")),
    region: header(req, "x-vercel-ip-country-region"),
    country: header(req, "x-vercel-ip-country"),
    timezone: header(req, "x-vercel-ip-timezone"),
    device: header(req, "user-agent").slice(0, 300),
    page: header(req, "referer"),
  };
}

const fail = (error: string, status: number, headers?: HeadersInit) =>
  Response.json({ success: false, error }, { status, headers });

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const name = typeof body?.name === "string" ? body.name.trim() : "";
    const email = typeof body?.email === "string" ? body.email.trim() : "";
    const message = typeof body?.message === "string" ? body.message.trim() : "";

    // Bot traps: filled honeypot, or form submitted faster than a human can type.
    // Answer "success" so bots don't learn what tripped them.
    const tooFast = typeof body?.startedAt !== "number" || Date.now() - body.startedAt < 2500;
    if (body?.website || tooFast) return Response.json({ success: true });

    if (!name || !email || !message) return fail("Please fill all fields.", 400);
    if (name.length > 100 || email.length > 200 || message.length > 5000) return fail("Message is too long.", 400);
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return fail("Please enter a valid email.", 400);

    const apiKey = process.env.RESEND_API_KEY;
    if (!apiKey) {
      console.error("RESEND_API_KEY is not configured.");
      return fail("Email service is not configured.", 500);
    }
    const resend = new Resend(apiKey);
    const info = clientInfo(req);

    // Rate limits: per IP (short + daily) and per email address
    const checks = [
      await rateLimit(`ip:${info.ip}`, 3, 10),
      await rateLimit(`ipday:${info.ip}`, 10, 1440),
      await rateLimit(`mail:${email.toLowerCase()}`, 2, 10),
    ];
    const blocked = checks.find((c) => !c.ok);
    if (blocked) {
      const mins = Math.ceil(blocked.retryAfter / 60);
      return fail(
        `Too many messages. Please try again in ${mins} minute${mins === 1 ? "" : "s"}.`,
        429,
        { "Retry-After": String(blocked.retryAfter) },
      );
    }

    const where = [info.city, info.region, info.country].filter(Boolean).join(", ") || "unknown";
    const when = new Date().toLocaleString("en-PH", { timeZone: "Asia/Manila", dateStyle: "medium", timeStyle: "short" });
    const row = (k: string, v: string) =>
      `<tr><td style="padding:6px 12px 6px 0;color:#6b7280;vertical-align:top">${k}</td><td style="padding:6px 0">${v}</td></tr>`;

    const { error } = await resend.emails.send({
      from: "Portfolio Contact <onboarding@resend.dev>",
      to: [process.env.CONTACT_TO_EMAIL ?? "codeonly2421@gmail.com"],
      replyTo: email, // hit "Reply" and it goes straight to the visitor
      subject: `[Portfolio] ${name.replace(/[\r\n]/g, " ")} • ${info.country || "??"}`,
      html: `
        <div style="font-family:Arial,sans-serif;max-width:600px">
          <h2 style="margin:0 0 4px">New message from your portfolio</h2>
          <p style="margin:0 0 16px;color:#6b7280">Reply to this email to answer ${esc(name)} directly.</p>
          <table style="border-collapse:collapse;font-size:14px">
            ${row("Name", esc(name))}
            ${row("Email", `<a href="mailto:${esc(email)}">${esc(email)}</a>`)}
            ${row("Sent", esc(when) + " (Manila)")}
          </table>
          <div style="margin:16px 0;padding:14px;border-left:3px solid #08D665;background:#f4f4f5;white-space:pre-wrap">${esc(message)}</div>
          <p style="margin:0 0 6px;font-weight:bold;font-size:13px">Sender details</p>
          <table style="border-collapse:collapse;font-size:13px">
            ${row("IP address", `<a href="https://ipinfo.io/${encodeURIComponent(info.ip)}">${esc(info.ip)}</a>`)}
            ${row("Location", esc(where))}
            ${row("Timezone", esc(info.timezone || "unknown"))}
            ${row("Device", esc(info.device || "unknown"))}
            ${row("Sent from", esc(info.page || "unknown"))}
          </table>
          <p style="color:#9ca3af;font-size:12px">IP and location are approximate (VPNs and mobile networks can be off).</p>
        </div>`,
    });

    if (error) {
      console.error(error);
      return fail("Could not send the message. Please try again.", 502);
    }
    return Response.json({ success: true });
  } catch (err) {
    console.error(err);
    return fail("Something went wrong.", 500);
  }
}
