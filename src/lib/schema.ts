import { site, sameAs } from "@/lib/site";
import { whatsappNumber, whatsappConfigured } from "@/lib/whatsapp";

/**
 * §15.3 — structured data on every page type. Written by hand rather than
 * pulled from a plugin so nothing gets emitted that we cannot stand behind:
 * unconfirmed facts are simply absent, never guessed at.
 */

export function jsonLd(data: Record<string, unknown>) {
  return {
    __html: JSON.stringify(data).replace(/</g, "\\u003c"),
  };
}

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${site.url}/#organization`,
    name: site.name,
    url: site.url,
    description: site.entityDescription,
    ...(site.foundedYear ? { foundingDate: site.foundedYear } : {}),
    founder: {
      "@type": "Person",
      "@id": `${site.url}/studio#founder`,
      name: site.founder,
      jobTitle: site.founderRole,
    },
    address: {
      "@type": "PostalAddress",
      addressRegion: site.addressRegion,
      addressCountry: site.addressCountry,
    },
    areaServed: ["IN", "AE", "SA", "QA", "OM", "KW", "BH", "GB", "US"],
    knowsLanguage: ["ml", "ta", "en"],
    sameAs,
    ...(whatsappConfigured
      ? {
          contactPoint: [
            {
              "@type": "ContactPoint",
              contactType: "sales",
              telephone: `+${whatsappNumber}`,
              availableLanguage: ["Malayalam", "Tamil", "English"],
              url: `https://wa.me/${whatsappNumber}`,
            },
          ],
        }
      : {}),
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${site.url}/#website`,
    url: site.url,
    name: site.name,
    description: site.entityDescription,
    publisher: { "@id": `${site.url}/#organization` },
    inLanguage: "en",
  };
}

export function localBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${site.url}/studio#localbusiness`,
    name: site.name,
    description: site.entityDescription,
    url: `${site.url}/studio`,
    image: `${site.url}/media/hero-poster.jpg`,
    address: {
      "@type": "PostalAddress",
      addressRegion: site.addressRegion,
      addressCountry: site.addressCountry,
    },
    ...(whatsappConfigured ? { telephone: `+${whatsappNumber}` } : {}),
    knowsLanguage: ["ml", "ta", "en"],
    sameAs,
  };
}

export function personSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${site.url}/studio#founder`,
    name: site.founder,
    jobTitle: site.founderRole,
    worksFor: { "@id": `${site.url}/#organization` },
    knowsAbout: [
      "AI-native animation production",
      "Character canon and continuity",
      "Malayalam-language film production",
      "Colour grading for animated series",
    ],
  };
}

export function serviceSchema(offer: {
  name: string;
  shortDesc: string;
  url: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${site.url}${offer.url}#service`,
    name: offer.name,
    description: offer.shortDesc,
    url: `${site.url}${offer.url}`,
    provider: { "@id": `${site.url}/#organization` },
    areaServed: ["IN", "AE", "GB", "US"],
    availableLanguage: ["Malayalam", "Tamil", "English"],
  };
}

export function faqSchema(faqs: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };
}

export function articleSchema(post: {
  question: string;
  directAnswer: string;
  url: string;
  publishedAt: string;
  updatedAt: string;
  author: string;
  image?: string;
  language: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.question,
    description: post.directAnswer,
    url: `${site.url}${post.url}`,
    datePublished: post.publishedAt,
    dateModified: post.updatedAt,
    inLanguage: post.language,
    ...(post.image ? { image: `${site.url}${post.image}` } : {}),
    author: { "@type": "Person", name: post.author, "@id": `${site.url}/studio#founder` },
    publisher: { "@id": `${site.url}/#organization` },
    isPartOf: { "@id": `${site.url}/#website` },
  };
}

export function caseStudySchema(cs: {
  title: string;
  summary: string;
  url: string;
  heroImage: string;
  year: string;
  heroVideoId?: string;
}) {
  const base = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: cs.title,
    description: cs.summary,
    url: `${site.url}${cs.url}`,
    image: `${site.url}${cs.heroImage}`,
    dateCreated: cs.year,
    creator: { "@id": `${site.url}/#organization` },
  };
  if (!cs.heroVideoId) return base;
  return {
    ...base,
    video: {
      "@type": "VideoObject",
      name: cs.title,
      description: cs.summary,
      thumbnailUrl: `${site.url}${cs.heroImage}`,
      uploadDate: `${cs.year}-01-01`,
      embedUrl: `https://www.youtube.com/embed/${cs.heroVideoId}`,
    },
  };
}

export function breadcrumbSchema(items: { name: string; url: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: `${site.url}${item.url}`,
    })),
  };
}
