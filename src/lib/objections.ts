import { site } from "@/lib/site";

/**
 * §6 — THE OBJECTION STACK. HARD REQUIREMENT.
 *
 * In this category the deal is rarely lost on craft. It is lost when a
 * marketing lead loves the work, takes it to legal or to their CMO, and
 * cannot answer one of these. Every one is answered somewhere visible.
 *
 * Tone is flat and confident, never defensive. One or two sentences each —
 * an answer that needs a paragraph means the policy has not been decided.
 *
 * These strings are also the site's single best AI-answer content, because
 * they are the exact questions buyers type into an assistant (§15.7). They
 * are marked up as FAQPage wherever they render.
 */

export type Objection = {
  id: string;
  question: string;
  answer: string;
  proof?: { label: string; href: string };
  /** The four highest-stakes items repeat on every offer page. */
  topFour?: boolean;
};

export const objections: Objection[] = [
  {
    id: "ownership",
    question: "Who owns the output?",
    answer:
      "You do. Full ownership of the final deliverables is assigned to you in writing on final payment. We retain our pipeline and methodology, and non-exclusive rights to show the work in our portfolio once you have approved it.",
    proof: { label: "Read the terms", href: "/legal/terms" },
    topFour: true,
  },
  {
    id: "commercial-safety",
    question: "Is it safe to use commercially?",
    answer:
      "Yes. No real person's likeness or voice without a signed release, no copyrighted characters, music original or licensed, and every character we build is designed by us. That policy is in the contract, not just on this page.",
    proof: { label: "Read the terms", href: "/legal/terms" },
    topFour: true,
  },
  {
    id: "confidentiality",
    question: "Is our confidential material safe?",
    answer:
      "We are NDA-friendly, you get one named point of contact, and nothing is published without your written approval. Our stated position on which tools ever receive client material is on the studio page.",
    proof: { label: "How we handle your material", href: "/studio#working-with-us" },
    topFour: true,
  },
  {
    id: "looks-ai",
    question: "Will it look AI?",
    answer:
      "That is what the canon system is for — a locked character sheet, a head-unit scale, six named grades and a frame law, applied to every shot. Judge it on the episodes rather than on a demo.",
    proof: { label: "See the canon in the work", href: "/work/kuttappan" },
    topFour: true,
  },
  {
    id: "tools-change",
    question: "What if the tools change next month?",
    answer:
      "The canon is the asset, not the model. Our pipeline is tool-agnostic by design, so the visual system survives a tool swap — which is exactly why we document it the way we do.",
    proof: { label: "The pipeline", href: "/studio#pipeline" },
  },
  {
    id: "revisions",
    question: "How many revisions do we get?",
    answer:
      "Two rounds before canon lock, stated up front. Changes after canon lock are change orders, priced when they come up. We publish this so it is a conversation at the start rather than an argument at the end.",
    proof: { label: "Engagement models", href: "/services#engagement" },
  },
  {
    id: "disclosure",
    question: "Do we have to disclose AI use?",
    answer:
      "We label AI-generated content wherever the platform or your own policy requires it, and we will match your disclosure policy rather than ask you to match ours.",
  },
  {
    id: "who-does-the-work",
    question: "Who is actually doing the work?",
    answer:
      "The studio is founder-led by Sahaya Rex, who directs every project, and you get one point of contact from first message to delivery.",
    proof: { label: "Meet the studio", href: "/studio" },
  },
];

export const topFourObjections = objections.filter((o) => o.topFour);

export function objectionsById(ids: string[]) {
  return ids
    .map((id) => objections.find((o) => o.id === id))
    .filter((o): o is Objection => Boolean(o));
}

/** §10 — the four-step process, published so a WhatsApp-first studio reads
 *  as a choice rather than as a guy with a phone. */
export const process = [
  {
    step: "01",
    title: "You message us",
    body: `One tap on WhatsApp, or an email to ${site.email}. ${
      site.responseHours ? `We reply ${site.responseHours}.` : "We reply within our working hours."
    }`,
  },
  {
    step: "02",
    title: "We scope it together",
    body: "A short call if it helps, then a written proposal — scope, deliverables, timeline and price.",
  },
  {
    step: "03",
    title: "We contract properly",
    body: "Agreement, invoice and delivery paperwork go by email, like any studio. Production updates stay on WhatsApp.",
  },
  {
    step: "04",
    title: "We produce and deliver",
    body: "Canon first, then shots, then grade and mix. Files arrive on a shared link, cut for every place they have to run.",
  },
];
