export const dynamic = "force-static";

import { journal } from "#content";
import { ogCard, ogSize, ogContentType } from "@/lib/og";

export const alt = "AImaginist Studio journal";
export const size = ogSize;
export const contentType = ogContentType;

export function generateStaticParams() {
  return journal.map((p) => ({ slug: p.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = journal.find((p) => p.slug === slug);
  return ogCard({
    eyebrow: "Journal",
    title: post?.question ?? "Journal",
    meta: post?.author,
  });
}
