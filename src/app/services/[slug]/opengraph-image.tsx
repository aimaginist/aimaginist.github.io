export const dynamic = "force-static";

import { offers } from "#content";
import { ogCard, ogSize, ogContentType } from "@/lib/og";

export const alt = "AImaginist Studio service";
export const size = ogSize;
export const contentType = ogContentType;

export function generateStaticParams() {
  return offers.map((o) => ({ slug: o.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const offer = offers.find((o) => o.slug === slug);
  return ogCard({
    eyebrow: "Services",
    title: offer?.name ?? "Services",
    meta: offer?.typicalTimeline,
  });
}
