"use server";

import { headers } from "next/headers";
import { eq } from "drizzle-orm";
import { briefSchema } from "@/lib/brief-schema";
import { getDb, dbConfigured, schema } from "@/db";
import { limitBrief } from "@/lib/rate-limit";
import { notifyNewBrief } from "@/lib/notify";

export type SubmitResult =
  | { ok: true; id: string; projectName: string }
  | { ok: false; error: string; fieldErrors?: Record<string, string[]> };

/**
 * §13 — routing on submit: DB write, then WhatsApp notification. No email
 * provider is involved anywhere in this flow (§16).
 *
 * §14 — errors explain what happened and how to fix it. A silently failing
 * brief form is the worst possible failure on this site, so every branch here
 * returns something a person can act on.
 */
export async function submitBrief(raw: unknown): Promise<SubmitResult> {
  const parsed = briefSchema.safeParse(raw);
  if (!parsed.success) {
    return {
      ok: false,
      error: "Some answers need another look.",
      fieldErrors: parsed.error.flatten().fieldErrors as Record<string, string[]>,
    };
  }
  const data = parsed.data;

  /* Honeypot. A real person never fills this field; a bot usually does.
     We accept silently rather than telling the bot it was caught. */
  if (data.website) {
    return { ok: true, id: "ok", projectName: data.projectName || "" };
  }

  const h = await headers();
  const ip = h.get("x-forwarded-for")?.split(",")[0]?.trim() || h.get("x-real-ip") || "unknown";

  const { success } = await limitBrief(ip);
  if (!success) {
    return {
      ok: false,
      error:
        "That is a few briefs from one connection in a short window. Give it an hour, or message us on WhatsApp and we will pick it up there.",
    };
  }

  if (!dbConfigured) {
    console.error("[brief] DATABASE_URL missing — brief could not be stored", {
      whatsapp: data.whatsappNumber,
    });
    return {
      ok: false,
      error:
        "We could not save that just now. Message us on WhatsApp instead — it reaches the same place, faster.",
    };
  }

  try {
    const db = getDb();
    const [row] = await db
      .insert(schema.briefs)
      .values({
        offers: data.offers,
        projectName: data.projectName || null,
        brandDescription: data.brandDescription,
        audience: data.audience || null,
        desiredFeeling: data.desiredFeeling || null,
        references: data.references.filter(Boolean),
        formats: data.formats,
        quantity: data.quantity || null,
        languages: data.languages,
        channels: data.channels,
        desiredDate: data.desiredDate || null,
        budgetBand: data.budgetBand || null,
        name: data.name || null,
        company: data.company || null,
        whatsappNumber: data.whatsappNumber,
        email: data.email || null,
        country: data.country || null,
        heardAboutUs: data.heardAboutUs || null,
        fileUrls: data.fileUrls,
        consentAt: new Date(),
        status: "new",
      })
      .returning({ id: schema.briefs.id });

    /* The brief is safe from here. The notification is best-effort. */
    const notified = await notifyNewBrief({
      id: row.id,
      name: data.name || "",
      company: data.company || "",
      offers: data.offers,
      budgetBand: data.budgetBand || "",
      projectName: data.projectName || "",
    });

    if (notified) {
      await db
        .update(schema.briefs)
        .set({ notifiedAt: new Date() })
        .where(eq(schema.briefs.id, row.id))
        .catch(() => {});
    }

    return { ok: true, id: row.id, projectName: data.projectName || "" };
  } catch (err) {
    console.error("[brief] write failed", err);
    return {
      ok: false,
      error:
        "Something went wrong saving that. Nothing is lost on your side — copy your answers and message us on WhatsApp, and we will take it from there.",
    };
  }
}
