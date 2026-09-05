import "server-only";
import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import * as schema from "./schema";

/**
 * Lazily connected, so a missing DATABASE_URL is a runtime error on the one
 * route that needs it rather than a build failure across the whole site.
 * §19 requires every page to render; a database outage must not take the work
 * and the journal down with it.
 */
let cached: ReturnType<typeof drizzle<typeof schema>> | null = null;

export function getDb() {
  if (cached) return cached;
  const url = process.env.DATABASE_URL;
  if (!url) throw new Error("DATABASE_URL is not set — see .env.example and docs/DEPLOY.md");
  cached = drizzle(neon(url), { schema });
  return cached;
}

export const dbConfigured = Boolean(process.env.DATABASE_URL);
export { schema };
