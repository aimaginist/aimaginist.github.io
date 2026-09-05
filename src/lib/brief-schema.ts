import { z } from "zod";

/**
 * §13 — one schema, validated on the client for feedback and on the server for
 * truth. Only offer, story description and WhatsApp number are required;
 * everything else is optional, and "not sure yet" never blocks submission.
 */

export const BUDGET_BANDS = [
  /* §21.3 — replaced with the founder's real bands. "Not sure yet" stays. */
  "Not sure yet",
] as const;

export const FORMATS = [
  "Brand film",
  "Product film",
  "Campaign spot",
  "Anthem / music film",
  "Character or series",
  "Reels / Shorts pack",
  "Explainer",
  "Website or microsite",
] as const;

export const CHANNELS = [
  "YouTube",
  "Instagram",
  "Broadcast TV",
  "OTT",
  "Cinema",
  "Website",
  "Event / LED",
] as const;

export const LANGUAGES = ["Malayalam", "Tamil", "English", "Hindi", "Other"] as const;

export const HEARD_OPTIONS = [
  "YouTube",
  "Instagram",
  "LinkedIn",
  "A search engine",
  "An AI assistant (ChatGPT, Claude, Perplexity, Gemini)",
  "Someone recommended you",
  "Other",
] as const;

const urlish = z
  .string()
  .trim()
  .max(500)
  .refine((v) => v === "" || /^https?:\/\/|^www\./i.test(v), {
    message: "Paste a full link, or leave it blank",
  });

export const briefSchema = z.object({
  /* Step 1 — required */
  offers: z.array(z.string()).min(1, "Pick at least one — you can change it later"),

  /* Step 2 — brandDescription required */
  projectName: z.string().trim().max(160).optional().or(z.literal("")),
  brandDescription: z
    .string()
    .trim()
    .min(20, "A couple of sentences is enough — who the brand is and what it stands for")
    .max(4000),
  audience: z.string().trim().max(2000).optional().or(z.literal("")),
  desiredFeeling: z.string().trim().max(2000).optional().or(z.literal("")),
  references: z.array(urlish).max(6).default([]),

  /* Step 3 */
  formats: z.array(z.string()).default([]),
  quantity: z.string().trim().max(120).optional().or(z.literal("")),
  languages: z.array(z.string()).default([]),
  channels: z.array(z.string()).default([]),

  /* Step 4 */
  desiredDate: z.string().trim().max(60).optional().or(z.literal("")),
  budgetBand: z.string().trim().max(120).optional().or(z.literal("")),

  /* Step 5 — whatsappNumber required */
  name: z.string().trim().max(160).optional().or(z.literal("")),
  company: z.string().trim().max(160).optional().or(z.literal("")),
  whatsappNumber: z
    .string()
    .trim()
    .min(8, "We need a number we can reply on")
    .max(24)
    .regex(/^[+()\d\s-]+$/, "Digits, spaces and + only"),
  email: z.string().trim().email("That does not look like an email").optional().or(z.literal("")),
  country: z.string().trim().max(80).optional().or(z.literal("")),

  /* §15.8 */
  heardAboutUs: z.string().trim().max(300).optional().or(z.literal("")),
  fileUrls: z.array(z.string()).max(5).default([]),

  /* §18 — DPDP consent, recorded with a timestamp. */
  consent: z.literal(true, {
    errorMap: () => ({ message: "We need this to hold your details at all" }),
  }),

  /* Spam trap. A real person never fills this; a bot usually does. */
  website: z.string().max(0).optional().or(z.literal("")),
});

export type BriefInput = z.input<typeof briefSchema>;
export type BriefValues = z.output<typeof briefSchema>;

export const emptyBrief: BriefInput = {
  offers: [],
  projectName: "",
  brandDescription: "",
  audience: "",
  desiredFeeling: "",
  references: [""],
  formats: [],
  quantity: "",
  languages: [],
  channels: [],
  desiredDate: "",
  budgetBand: "",
  name: "",
  company: "",
  whatsappNumber: "",
  email: "",
  country: "",
  heardAboutUs: "",
  fileUrls: [],
  consent: true as const,
  website: "",
};

/** The fields each step is responsible for, used to validate step by step. */
export const stepFields = [
  ["offers"],
  ["projectName", "brandDescription", "audience", "desiredFeeling", "references"],
  ["formats", "quantity", "languages", "channels"],
  ["desiredDate", "budgetBand"],
  ["name", "company", "whatsappNumber", "email", "country", "heardAboutUs", "consent"],
] as const;
