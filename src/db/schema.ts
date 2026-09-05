import {
  pgTable,
  uuid,
  text,
  timestamp,
  jsonb,
  index,
} from "drizzle-orm/pg-core";

/**
 * §10 — the database is the source of truth for briefs. The WhatsApp
 * notification is a convenience on top of it; if Meta's Cloud API is down or
 * not yet approved, the brief is still safe and still readable at /admin/briefs.
 *
 * §13 phase 2 — the client portal is designed for but not built. The schema is
 * shaped so magic-link auth, project timelines and versioned deliverables can
 * be added without a rewrite: submissions carry a stable id, a status, and a
 * contact identity that a future `clients` table can key against.
 */
export const briefs = pgTable(
  "briefs",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),

    /* Step 1 — what do you need */
    offers: jsonb("offers").$type<string[]>().notNull().default([]),

    /* Step 2 — what's the story */
    projectName: text("project_name"),
    brandDescription: text("brand_description").notNull(),
    audience: text("audience"),
    desiredFeeling: text("desired_feeling"),
    references: jsonb("references").$type<string[]>().notNull().default([]),

    /* Step 3 — scope */
    formats: jsonb("formats").$type<string[]>().notNull().default([]),
    quantity: text("quantity"),
    languages: jsonb("languages").$type<string[]>().notNull().default([]),
    channels: jsonb("channels").$type<string[]>().notNull().default([]),

    /* Step 4 — timeline & budget */
    desiredDate: text("desired_date"),
    budgetBand: text("budget_band"),

    /* Step 5 — you */
    name: text("name"),
    company: text("company"),
    whatsappNumber: text("whatsapp_number").notNull(),
    email: text("email"),
    country: text("country"),

    /* §15.8 — the only way we ever learn an assistant recommended us. */
    heardAboutUs: text("heard_about_us"),

    fileUrls: jsonb("file_urls").$type<string[]>().notNull().default([]),

    /* §18 — DPDP requires consent recorded with a timestamp. */
    consentAt: timestamp("consent_at", { withTimezone: true }).notNull(),

    status: text("status").notNull().default("new"),
    notifiedAt: timestamp("notified_at", { withTimezone: true }),
  },
  (t) => [index("briefs_created_at_idx").on(t.createdAt)],
);

export type Brief = typeof briefs.$inferSelect;
export type NewBrief = typeof briefs.$inferInsert;
