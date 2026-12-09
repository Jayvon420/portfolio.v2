import { Ratelimit } from "@upstash/ratelimit";
import { Redis } from "@upstash/redis";

/** Global limits need Upstash Redis (set the env vars). Without it, falls back to per-instance memory. */
const hasRedis = Boolean(
  (process.env.UPSTASH_REDIS_REST_URL && process.env.UPSTASH_REDIS_REST_TOKEN) ||
    (process.env.KV_REST_API_URL && process.env.KV_REST_API_TOKEN),
);
const redis = hasRedis ? Redis.fromEnv() : null;
const limiters = new Map<string, Ratelimit>();
const memory = new Map<string, number[]>();

export async function rateLimit(key: string, max: number, windowMin: number) {
  if (redis) {
    const id = `${max}-${windowMin}`;
    let rl = limiters.get(id);
    if (!rl) {
      rl = new Ratelimit({ redis, prefix: `contact:${id}`, limiter: Ratelimit.slidingWindow(max, `${windowMin} m`) });
      limiters.set(id, rl);
    }
    const r = await rl.limit(key);
    return { ok: r.success, retryAfter: Math.max(1, Math.ceil((r.reset - Date.now()) / 1000)) };
  }
  const now = Date.now();
  const win = windowMin * 60_000;
  const k = `${key}|${max}|${windowMin}`;
  const hits = (memory.get(k) ?? []).filter((t) => now - t < win);
  if (hits.length >= max) {
    memory.set(k, hits);
    return { ok: false, retryAfter: Math.max(1, Math.ceil((hits[0] + win - now) / 1000)) };
  }
  hits.push(now);
  memory.set(k, hits);
  return { ok: true, retryAfter: 0 };
}
