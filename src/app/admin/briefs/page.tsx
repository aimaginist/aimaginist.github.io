import { desc } from "drizzle-orm";
import { getDb, dbConfigured, schema } from "@/db";
import { cloudApiConfigured } from "@/lib/notify";

/**
 * §10 — the token-protected fallback, built first on purpose. Meta requires
 * business verification and pre-approved templates before we can send a
 * business-initiated WhatsApp message, so the form has to work on day one
 * without waiting on that. Every brief lands in the database, and this page
 * reads it back.
 *
 * This is a stopgap, not a product. §13 is explicit that building auth,
 * dashboards or file management in this pass means we have drifted.
 */
export const metadata = {
  title: "Briefs",
  robots: { index: false, follow: false, nocache: true },
};

export const dynamic = "force-dynamic";

function authorised(token?: string) {
  const expected = process.env.ADMIN_TOKEN;
  if (!expected || !token) return false;
  if (token.length !== expected.length) return false;
  let diff = 0;
  for (let i = 0; i < token.length; i++) diff |= token.charCodeAt(i) ^ expected.charCodeAt(i);
  return diff === 0;
}

export default async function AdminBriefs({
  searchParams,
}: {
  searchParams: Promise<{ token?: string }>;
}) {
  const { token } = await searchParams;

  if (!authorised(token)) {
    return (
      <div className="shell max-w-[42rem] py-[12rem]">
        <h1 className="font-display text-[1.75rem] font-light">Not this way</h1>
        <p className="mt-4 text-[0.9375rem] text-ink-2">
          This page needs a token. Append <code className="font-mono">?token=…</code> using the
          value in <code className="font-mono">ADMIN_TOKEN</code>.
        </p>
      </div>
    );
  }

  if (!dbConfigured) {
    return (
      <div className="shell max-w-[42rem] py-[12rem]">
        <h1 className="font-display text-[1.75rem] font-light">No database configured</h1>
        <p className="mt-4 text-[0.9375rem] text-ink-2">
          Set <code className="font-mono">DATABASE_URL</code> and run{" "}
          <code className="font-mono">npm run db:push</code>. Until then the brief form tells people
          to use WhatsApp rather than failing quietly.
        </p>
      </div>
    );
  }

  const db = getDb();
  const rows = await db.select().from(schema.briefs).orderBy(desc(schema.briefs.createdAt)).limit(200);

  return (
    <div className="shell py-[8rem]">
      <div className="flex flex-wrap items-baseline justify-between gap-4">
        <h1 className="font-display text-[clamp(1.75rem,3vw,2.5rem)] font-light tracking-[-0.03em]">
          Briefs
        </h1>
        <p className="label-mono text-ink-3">
          {rows.length} stored · WhatsApp notifications{" "}
          {cloudApiConfigured ? "on" : "off (Cloud API not configured)"}
        </p>
      </div>

      {rows.length === 0 ? (
        <p className="mt-10 border border-rule bg-paper-2 p-8 text-[0.9375rem] text-ink-2">
          Nothing yet. When a brief comes in it appears here, newest first.
        </p>
      ) : (
        <ul className="mt-10 grid gap-5">
          {rows.map((b) => (
            <li key={b.id} id={b.id} className="border border-rule bg-paper p-6 target:border-naadan">
              <div className="flex flex-wrap items-baseline justify-between gap-3">
                <h2 className="font-display text-[1.25rem] font-medium">
                  {b.projectName || "Untitled brief"}
                </h2>
                <p className="label-mono text-ink-3 tabular-nums">
                  {b.createdAt.toISOString().slice(0, 16).replace("T", " ")} ·{" "}
                  {b.notifiedAt ? "notified" : "not notified"}
                </p>
              </div>
              <p className="label-mono mt-3 text-ink-3">
                {[b.name, b.company, b.country].filter(Boolean).join(" · ") || "No name given"}
              </p>
              <p className="mt-2 font-mono text-[0.9375rem]">
                <a href={`https://wa.me/${b.whatsappNumber.replace(/\D/g, "")}`} className="underline underline-offset-4">
                  {b.whatsappNumber}
                </a>
                {b.email ? <span className="ml-3 text-ink-3">{b.email}</span> : null}
              </p>
              <dl className="mt-5 grid gap-4 border-t border-rule pt-5 sm:grid-cols-2">
                <div>
                  <dt className="label-mono text-ink-3">Offers</dt>
                  <dd className="mt-1.5 text-[0.9375rem]">{b.offers.join(", ") || "—"}</dd>
                </div>
                <div>
                  <dt className="label-mono text-ink-3">Budget</dt>
                  <dd className="mt-1.5 text-[0.9375rem]">{b.budgetBand || "Not stated"}</dd>
                </div>
                <div className="sm:col-span-2">
                  <dt className="label-mono text-ink-3">The brand</dt>
                  <dd className="mt-1.5 text-[0.9375rem] whitespace-pre-wrap text-ink-2">
                    {b.brandDescription}
                  </dd>
                </div>
                {b.audience ? (
                  <div>
                    <dt className="label-mono text-ink-3">Audience</dt>
                    <dd className="mt-1.5 text-[0.9375rem] text-ink-2">{b.audience}</dd>
                  </div>
                ) : null}
                {b.desiredFeeling ? (
                  <div>
                    <dt className="label-mono text-ink-3">Wants them to</dt>
                    <dd className="mt-1.5 text-[0.9375rem] text-ink-2">{b.desiredFeeling}</dd>
                  </div>
                ) : null}
                <div>
                  <dt className="label-mono text-ink-3">Scope</dt>
                  <dd className="mt-1.5 text-[0.9375rem] text-ink-2">
                    {[b.quantity, b.formats.join(", "), b.languages.join(", "), b.channels.join(", ")]
                      .filter(Boolean)
                      .join(" · ") || "—"}
                  </dd>
                </div>
                <div>
                  <dt className="label-mono text-ink-3">Timing</dt>
                  <dd className="mt-1.5 text-[0.9375rem] text-ink-2">{b.desiredDate || "—"}</dd>
                </div>
                {b.references.length ? (
                  <div className="sm:col-span-2">
                    <dt className="label-mono text-ink-3">References</dt>
                    <dd className="mt-1.5 flex flex-col gap-1 text-[0.875rem]">
                      {b.references.map((r) => (
                        <a key={r} href={r} rel="noopener noreferrer" target="_blank" className="underline underline-offset-4">
                          {r}
                        </a>
                      ))}
                    </dd>
                  </div>
                ) : null}
                {b.heardAboutUs ? (
                  <div className="sm:col-span-2">
                    <dt className="label-mono text-ink-3">Heard about us</dt>
                    <dd className="mt-1.5 text-[0.9375rem] text-naadan-ink">{b.heardAboutUs}</dd>
                  </div>
                ) : null}
              </dl>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
