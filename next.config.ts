import type { NextConfig } from "next";

/**
 * Two build targets from one codebase.
 *
 *   npm run build          → full Node build (form, uploads, admin, redirects)
 *   npm run build:static   → STATIC_EXPORT=1, for GitHub Pages
 *
 * The static target drops anything that needs a server. See
 * `scripts/build-static.mjs` and docs/DEPLOY.md for exactly what that costs.
 */
const STATIC = process.env.STATIC_EXPORT === "1";

/**
 * §19 — redirects are single-hop, never chained. Retrieval agents give up
 * after very few hops, so an old URL points straight at its final destination
 * rather than at another redirect.
 *
 * A static host cannot issue a 301 at all, so on GitHub Pages these are
 * re-created as meta-refresh stubs by the static build script. That is weaker
 * than a real redirect, and it is called out in docs/DEPLOY.md.
 *
 * The old site's full URL list is still outstanding (§21.18). Add each one
 * here *and* to the script's REDIRECTS list, and keep both flat.
 */
async function redirects() {
  return [
    { source: "/contact", destination: "/start", permanent: true },
    /* The anthem shipped under the club's own title; the brief's working name
       was KULACHAL. Kept as a single hop in case that name was ever shared. */
    { source: "/work/kulachal", destination: "/work/colachel-anthem", permanent: true },
    { source: "/about", destination: "/studio", permanent: true },
    { source: "/portfolio", destination: "/work", permanent: true },
    { source: "/blog", destination: "/journal", permanent: true },
    { source: "/blog/:slug", destination: "/journal/:slug", permanent: true },
    { source: "/services/:slug/faq", destination: "/services/:slug", permanent: true },
    /* 5 Dec 2026: content engines folded into brand films; music videos took its place. */
    { source: "/services/content-engines", destination: "/services/brand-films", permanent: true },
  ];
}

async function headers() {
  return [
    {
      source: "/media/:path*",
      headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
    },
    {
      source: "/:path*",
      headers: [
        { key: "X-Content-Type-Options", value: "nosniff" },
        { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        { key: "X-Frame-Options", value: "SAMEORIGIN" },
      ],
    },
  ];
}

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,

  /* GitHub Pages serves directories, so emit /work/index.html rather than
     work.html. There is no image optimiser there either, so images ship as
     authored — which is why everything in public/media is already sized and
     compressed at source rather than relying on next/image to fix it. */
  ...(STATIC
    ? {
        output: "export" as const,
        trailingSlash: true,
        images: { unoptimized: true },
      }
    : {
        images: {
          formats: ["image/avif" as const, "image/webp" as const],
          /* §12 — assume Indian 4G, not fibre. */
          deviceSizes: [360, 420, 640, 828, 1080, 1280, 1600, 1920],
        },
        redirects,
        headers,
      }),
};

export default nextConfig;
