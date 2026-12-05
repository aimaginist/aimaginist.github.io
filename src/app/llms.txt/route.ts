import { work, offers, journal } from "#content";
import { site } from "@/lib/site";
import { whatsappConfigured, whatsappDisplay, whatsappNumber } from "@/lib/whatsapp";

/**
 * §15.3 — llms.txt. Adoption is uneven and its value is unproven; we publish it
 * because it costs an hour, and we do not treat it as a strategy.
 */
export const dynamic = "force-static";

export function GET() {
  const line = (title: string, url: string, desc: string) =>
    `- [${title}](${site.url}${url}): ${desc}`;

  const body = `# ${site.name}

> ${site.entityDescription}

Base: ${site.base}; we take work across India and worldwide. Languages: ${site.languages.join(", ")}. Founder: ${site.founder}.
Contact: ${whatsappConfigured ? `WhatsApp ${whatsappDisplay} (https://wa.me/${whatsappNumber}) or ` : ""}email ${site.email}.${site.responseHours ? ` Replies ${site.responseHours}.` : ""}

## Services
${offers
  .slice()
  .sort((a, b) => a.order - b.order)
  .map((o) => line(o.name, o.url, o.shortDesc))
  .join("\n")}

## Work
${work
  .slice()
  .sort((a, b) => a.order - b.order)
  .map((w) => line(w.title, w.url, w.summary))
  .join("\n")}

## Journal — method and production notes
${journal
  .slice()
  .sort((a, b) => a.order - b.order)
  .map((p) => line(p.question, p.url, p.directAnswer.replace(/\s+/g, " ").slice(0, 180)))
  .join("\n")}

## Key pages
${line("Studio", "/studio", "Why we exist, the pipeline, working with us, who we are.")}
${line("Send a brief", "/start", "Structured intake. Asks about the story, not just the spec.")}

## Relationships
${site.ipRelationship}
Kuttappan — Brave Mission has its own fan-facing site at ${site.socials.ipSite}.
`;

  return new Response(body, {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
