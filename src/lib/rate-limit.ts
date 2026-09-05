import "server-only";

/**
 * §16 — Upstash on the submission endpoint. Falls back to an in-process
 * counter when Upstash is not configured, so local development and a
 * first deploy are not blocked on provisioning Redis. The in-process version
 * is per-instance and therefore weak: treat it as a speed bump, not a control,
 * and set the Upstash variables before launch.
 */

type Result = { success: boolean; remaining: number };

const WINDOW_MS = 60 * 60 * 1000;
const LIMIT = 5;

const memory = new Map<string, { count: number; reset: number }>();

function memoryLimit(key: string): Result {
  const now = Date.now();
  const entry = memory.get(key);
  if (!entry || entry.reset < now) {
    memory.set(key, { count: 1, reset: now + WINDOW_MS });
    return { success: true, remaining: LIMIT - 1 };
  }
  entry.count += 1;
  return { success: entry.count <= LIMIT, remaining: Math.max(0, LIMIT - entry.count) };
}

export async function limitBrief(ip: string): Promise<Result> {
  const url = process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN;
  if (!url || !token) return memoryLimit(ip);

  try {
    const { Ratelimit } = await import("@upstash/ratelimit");
    const { Redis } = await import("@upstash/redis");
    const limiter = new Ratelimit({
      redis: new Redis({ url, token }),
      limiter: Ratelimit.slidingWindow(LIMIT, "1 h"),
      prefix: "aim:brief",
    });
    const { success, remaining } = await limiter.limit(ip);
    return { success, remaining };
  } catch {
    /* Rate limiting must never be the reason a real brief is lost. */
    return memoryLimit(ip);
  }
}
