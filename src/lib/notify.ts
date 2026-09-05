import "server-only";
import { site } from "@/lib/site";

/**
 * §10 — how a /start submission reaches us without email.
 *
 * 1. Write to the database. The DB is the source of truth.
 * 2. Send a WhatsApp notification through the Cloud API using an approved
 *    template.
 * 3. If the Cloud API is not set up, fall back to the DB plus the
 *    token-protected /admin/briefs page. That fallback is built first, on
 *    purpose: Meta requires business verification and template approval for
 *    business-initiated messages, and the form has to work on day one.
 *
 * A failure here is logged and swallowed. Losing the notification is survivable;
 * losing the brief is not, and the brief is already committed by this point.
 */

export type NotifyPayload = {
  id: string;
  name: string;
  company: string;
  offers: string[];
  budgetBand: string;
  projectName: string;
};

export const cloudApiConfigured = Boolean(
  process.env.WHATSAPP_CLOUD_TOKEN &&
    process.env.WHATSAPP_PHONE_NUMBER_ID &&
    process.env.WHATSAPP_NOTIFY_TO &&
    process.env.WHATSAPP_TEMPLATE_NAME,
);

export async function notifyNewBrief(payload: NotifyPayload): Promise<boolean> {
  if (!cloudApiConfigured) {
    console.info(
      `[brief] ${payload.id} received — Cloud API not configured, read it at /admin/briefs`,
    );
    return false;
  }

  const url = `https://graph.facebook.com/v21.0/${process.env.WHATSAPP_PHONE_NUMBER_ID}/messages`;
  const body = {
    messaging_product: "whatsapp",
    to: process.env.WHATSAPP_NOTIFY_TO,
    type: "template",
    template: {
      name: process.env.WHATSAPP_TEMPLATE_NAME,
      language: { code: process.env.WHATSAPP_TEMPLATE_LANG ?? "en" },
      components: [
        {
          type: "body",
          parameters: [
            { type: "text", text: payload.name || "Someone" },
            { type: "text", text: payload.company || "—" },
            { type: "text", text: payload.offers.join(", ") || "—" },
            { type: "text", text: payload.budgetBand || "Not stated" },
            { type: "text", text: `${site.url}/admin/briefs#${payload.id}` },
          ],
        },
      ],
    },
  };

  try {
    const res = await fetch(url, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.WHATSAPP_CLOUD_TOKEN}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(body),
    });
    if (!res.ok) {
      console.error(`[brief] ${payload.id} notification failed: ${res.status} ${await res.text()}`);
      return false;
    }
    return true;
  } catch (err) {
    console.error(`[brief] ${payload.id} notification threw`, err);
    return false;
  }
}
