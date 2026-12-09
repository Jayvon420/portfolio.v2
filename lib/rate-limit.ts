import { Redis } from "@upstash/redis";

/**
 * SPAM RULES (per IP address AND per email address)
 *  - 5 messages allowed.
 *  - After the 5th: locked for 1 hour.   Then 5 more allowed.
 *  - After those 5: locked for 5 hours.  Then 5 more allowed.
 *  - After those 5: locked for 24 hours. Then everything resets to a fresh 5.
 *  - If the visitor stays quiet for 24 hours, the count also resets.
 *
 * Storage: Upstash Redis when its env vars exist (needed on Vercel).
 * Otherwise in-memory, which is fine for testing on your own computer.
 *
 * Test shortcut: set RATE_LIMIT_FAST=true in .env.local and the locks last
 * 10s / 20s / 30s instead of 1h / 5h / 24h. NEVER set it in production.
 */
const MAX_PER_BATCH = 5;
const HOUR = 3_600_000;
const FAST = process.env.RATE_LIMIT_FAST === "true";
const LOCKS = FAST ? [10_000, 20_000, 30_000] : [1 * HOUR, 5 * HOUR, 24 * HOUR];
const FORGIVE = FAST ? 60_000 : 24 * HOUR;

type State = { sent: number; strikes: number; lockedUntil: number; lastAt: number };
const fresh = (): State => ({ sent: 0, strikes: 0, lockedUntil: 0, lastAt: 0 });

const hasRedis = Boolean(
  (process.env.UPSTASH_REDIS_REST_URL && process.env.UPSTASH_REDIS_REST_TOKEN) ||
    (process.env.KV_REST_API_URL && process.env.KV_REST_API_TOKEN),
);
const redis = hasRedis ? Redis.fromEnv() : null;
const memory = new Map<string, State>();

async function load(key: string): Promise<State> {
  if (redis) return (await redis.get<State>(`contact:${key}`)) ?? fresh();
  return memory.get(key) ?? fresh();
}

async function save(key: string, state: State) {
  if (redis) {
    const ttlSeconds = Math.ceil((LOCKS[LOCKS.length - 1] + FORGIVE) / 1000);
    await redis.set(`contact:${key}`, state, { ex: ttlSeconds });
  } else {
    memory.set(key, state);
  }
}

/** Applies the "completed 24h lock" and "quiet for 24h" resets. */
function normalize(s: State, now: number): State {
  if (s.lockedUntil > now) return s;
  if (s.strikes >= LOCKS.length) return fresh();
  if (s.lastAt && now - s.lastAt > FORGIVE) return fresh();
  return s;
}

/** Is this key currently locked? (does not count anything) */
export async function peek(key: string, now = Date.now()) {
  const s = await load(key);
  if (s.lockedUntil > now) return { ok: false, retryAfter: Math.ceil((s.lockedUntil - now) / 1000) };
  return { ok: true, retryAfter: 0 };
}

/** Count one successfully sent message. Starts a lock when the 5th is reached. */
export async function consume(key: string, now = Date.now()) {
  const s = normalize(await load(key), now);
  s.sent += 1;
  s.lastAt = now;
  let lockedNow = false;
  if (s.sent >= MAX_PER_BATCH) {
    s.lockedUntil = now + LOCKS[Math.min(s.strikes, LOCKS.length - 1)];
    s.strikes += 1;
    s.sent = 0;
    lockedNow = true;
  }
  await save(key, s);
  return { lockedNow, retryAfter: lockedNow ? Math.ceil((s.lockedUntil - now) / 1000) : 0 };
}

export function formatWait(seconds: number) {
  if (seconds < 60) return `${seconds} second${seconds === 1 ? "" : "s"}`;
  const minutes = Math.ceil(seconds / 60);
  if (minutes < 60) return `${minutes} minute${minutes === 1 ? "" : "s"}`;
  const hours = Math.ceil(minutes / 60);
  return `${hours} hour${hours === 1 ? "" : "s"}`;
}
