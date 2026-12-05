/**
 * Static export for GitHub Pages.
 *
 *   node scripts/build-static.mjs      →  ./out
 *
 * GitHub Pages runs no server, so three parts of the site cannot come with us:
 * the /start server action, /api/upload and /admin/briefs. Nothing is deleted —
 * this moves them aside for the duration of the build and puts them back
 * afterwards, so the same repo still deploys in full to a Node host.
 *
 * In their place /start becomes a real page that sends people to WhatsApp or
 * email, which is where briefs are handled anyway, so no internal link 404s.
 *
 * What is lost on Pages, and is documented in docs/DEPLOY.md:
 *   · the brief form, file uploads and the admin page
 *   · the 301 redirect map (a static host cannot issue one) — replaced below
 *     with meta-refresh stubs, which are weaker but keep old URLs alive
 */
import { cp, mkdir, rename, rm, writeFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import { spawnSync } from "node:child_process";
import path from "node:path";

const ROOT = process.cwd();
const PARK = path.join(ROOT, ".static-parked");

/** Routes that need a server. Parked for the build, restored after. */
const SERVER_ONLY = ["src/app/start", "src/app/admin", "src/app/api"];

/** Old-site URLs. A static host cannot 301, so these become meta-refresh stubs. */
const REDIRECTS = [
  ["contact", "/start/"],
  ["about", "/studio/"],
  ["portfolio", "/work/"],
  ["blog", "/journal/"],
  ["work/kulachal", "/work/colachel-anthem/"],
  ["services/content-engines", "/services/brand-films/"],
];

const STATIC_START = `import Link from "next/link";
import { WhatsAppCta, WhatsAppHelper } from "@/components/site/whatsapp-cta";
import { EmailCta } from "@/components/site/email-cta";
import { process as studioProcess } from "@/lib/objections";
import { site } from "@/lib/site";

export const metadata = {
  title: "Send a brief",
  description: "Tell us what you are trying to say. Briefs are taken on WhatsApp or by email.",
  robots: { index: false, follow: true },
  alternates: { canonical: "/start" },
};

export default function StartPage() {
  return (
    <div className="shell max-w-[68rem] pt-[9.5rem] pb-[clamp(4rem,8vw,7rem)]">
      <p className="label-mono text-ink-3">Send a brief</p>
      <h1 className="mt-6 max-w-[20ch] font-display text-[clamp(2rem,5vw,3.75rem)] leading-[1.02] font-light tracking-[-0.032em]">
        Tell us what you are trying to say.
      </h1>
      <p className="mt-6 max-w-[54ch] text-[1.0625rem] leading-[1.62] text-ink-2">
        Not the deliverable — the thing you actually want understood. Send it on WhatsApp, or email
        it if you would rather write it down. Either way you are talking to the person who will
        direct it, not to a form.
      </p>
      <p className="mt-5 max-w-[54ch] text-[0.9375rem] leading-relaxed text-ink-2">
        Useful to include: who the brand is and what it stands for, who is watching, what you want
        them to feel or do, roughly when you need it, and anything you like the feel of.
      </p>

      <div className="mt-9 flex flex-wrap gap-2.5">
        <WhatsAppCta surface="hero" size="lg" />
        <EmailCta surface="start" subject="A brief for AImaginist Studio" />
      </div>
      <WhatsAppHelper className="mt-4" />
      <p className="label-mono mt-2 text-ink-3">
        Email ·{" "}
        <span className="select-all tracking-[0.06em] normal-case" translate="no">
          {site.email}
        </span>
      </p>
      <Link
        href="/work"
        className="label-mono mt-8 inline-block underline decoration-naadan underline-offset-4"
      >
        See the work first →
      </Link>

      <div className="mt-16 border-t border-rule pt-10">
        <p className="label-mono text-ink-3">What happens next</p>
        <ol className="mt-6 grid gap-px border border-rule bg-rule sm:grid-cols-2 lg:grid-cols-4">
          {studioProcess.map((p) => (
            <li key={p.step} className="bg-paper p-6">
              <span className="label-mono text-naadan-ink">{p.step}</span>
              <h2 className="mt-3 font-display text-[1.0625rem] font-medium">{p.title}</h2>
              <p className="mt-2 text-[0.875rem] leading-[1.55] text-ink-2">{p.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
`;

const stub = (to) => `<!doctype html>
<html lang="en"><head>
<meta charset="utf-8">
<title>Moved</title>
<link rel="canonical" href="${to}">
<meta name="robots" content="noindex">
<meta http-equiv="refresh" content="0; url=${to}">
</head><body>This page has moved to <a href="${to}">${to}</a>.</body></html>
`;

async function park() {
  await mkdir(PARK, { recursive: true });
  for (const rel of SERVER_ONLY) {
    const from = path.join(ROOT, rel);
    if (!existsSync(from)) continue;
    const to = path.join(PARK, rel.replaceAll("/", "__"));
    await rm(to, { recursive: true, force: true });
    await rename(from, to);
  }
  await mkdir(path.join(ROOT, "src/app/start"), { recursive: true });
  await writeFile(path.join(ROOT, "src/app/start/page.tsx"), STATIC_START, "utf8");
}

async function restore() {
  await rm(path.join(ROOT, "src/app/start"), { recursive: true, force: true });
  for (const rel of SERVER_ONLY) {
    const from = path.join(PARK, rel.replaceAll("/", "__"));
    if (!existsSync(from)) continue;
    await rename(from, path.join(ROOT, rel));
  }
  await rm(PARK, { recursive: true, force: true });
}

let failed = false;
try {
  await park();

  /* Next caches route type validators under .next; with routes parked they
     reference files that are not there and the type check fails. */
  await rm(path.join(ROOT, ".next"), { recursive: true, force: true });
  await rm(path.join(ROOT, "out"), { recursive: true, force: true });

  const res = spawnSync("npm", ["run", "build"], {
    stdio: "inherit",
    shell: true,
    env: { ...process.env, STATIC_EXPORT: "1" },
  });
  if (res.status !== 0) throw new Error(`next build exited ${res.status}`);

  const out = path.join(ROOT, "out");

  /* Pages ignores any directory beginning with an underscore unless told not
     to, which would silently drop the whole of /_next. */
  await writeFile(path.join(out, ".nojekyll"), "", "utf8");

  /* The custom domain lives in the repo, not in the Pages UI. */
  await cp(path.join(ROOT, "public/CNAME"), path.join(out, "CNAME")).catch(() => {});

  for (const [from, to] of REDIRECTS) {
    const dir = path.join(out, from);
    await mkdir(dir, { recursive: true });
    await writeFile(path.join(dir, "index.html"), stub(to), "utf8");
  }

  console.log("\nStatic export ready in ./out");
} catch (err) {
  failed = true;
  console.error("\nStatic export failed:", err.message);
} finally {
  await restore();
  console.log("Parked routes restored.");
}

process.exit(failed ? 1 : 0);
