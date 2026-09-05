export const dynamic = "force-static";

import { work } from "#content";
import { ogCard, ogSize, ogContentType } from "@/lib/og";

export const alt = "AImaginist Studio case study";
export const size = ogSize;
export const contentType = ogContentType;

export function generateStaticParams() {
  return work.map((w) => ({ slug: w.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const item = work.find((w) => w.slug === slug);
  return ogCard({
    eyebrow: "Work",
    title: item?.title ?? "Work",
    meta: item ? [item.client, item.year].filter(Boolean).join(" · ") : undefined,
  });
}
