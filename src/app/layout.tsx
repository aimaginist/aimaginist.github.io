import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { Funnel_Display, Funnel_Sans, JetBrains_Mono, Anek_Malayalam } from "next/font/google";
import "./globals.css";

import { site } from "@/lib/site";
import { SiteNav } from "@/components/site/nav";
import { SiteFooter } from "@/components/site/footer";
import { FloatingWhatsApp } from "@/components/site/floating-whatsapp";
import { SmoothScroll } from "@/components/site/smooth-scroll";
import { jsonLd, organizationSchema, websiteSchema } from "@/lib/schema";
import { plausibleDomain } from "@/lib/analytics";

/* §19 — self-hosted at build by next/font, `display: swap`, no layout shift. */
const display = Funnel_Display({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-funnel-display",
  display: "swap",
});
const sans = Funnel_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-funnel-sans",
  display: "swap",
});
const mono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains",
  display: "swap",
});
const malayalam = Anek_Malayalam({
  subsets: ["malayalam", "latin"],
  weight: ["400", "500", "600"],
  variable: "--font-anek",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "AImaginist Studio — AI film and animation studio",
    template: "%s · AImaginist Studio",
  },
  /* §2 — the one-paragraph public version, verbatim, trimmed only to fit. */
  description: site.entityDescription,
  applicationName: site.name,
  keywords: [
    "AI film studio India",
    "AI music video production",
    "Tamil AI music video",
    "Malayalam animation studio",
    "AI animation studio India",
    "animated brand film India",
    "Tamil animated ad film",
  ],
  authors: [{ name: site.founder }],
  creator: site.founder,
  publisher: site.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: site.name,
    locale: "en_IN",
    url: site.url,
    title: "AImaginist Studio — AI film and animation studio",
    description: site.entityDescription,
  },
  twitter: { card: "summary_large_image", creator: "@AImaginistLab" },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
};

export const viewport: Viewport = {
  themeColor: "#fbfaf7",
  colorScheme: "light",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${sans.variable} ${mono.variable} ${malayalam.variable}`}
    >
      <body className="min-h-screen antialiased">
        {/* §15.3 — entity schema in the initial HTML on every page. */}
        <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(organizationSchema())} />
        <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(websiteSchema())} />

        <a
          href="#main"
          className="focus:bg-ink focus:text-paper sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-full focus:px-5 focus:py-3"
        >
          Skip to content
        </a>

        <SmoothScroll>
          <SiteNav />
          <main id="main">{children}</main>
          <SiteFooter />
          <FloatingWhatsApp />
        </SmoothScroll>

        {plausibleDomain ? (
          <Script
            defer
            data-domain={plausibleDomain}
            src="https://plausible.io/js/script.outbound-links.js"
            strategy="afterInteractive"
          />
        ) : null}
      </body>
    </html>
  );
}
