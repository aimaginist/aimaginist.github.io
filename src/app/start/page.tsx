import { offers } from "#content";
import { BriefForm } from "./brief-form";

/** §13 — /start is noindex, and so is its confirmation state. */
export const metadata = {
  title: "Send a brief",
  description: "Tell us what you are trying to say. Five short steps.",
  robots: { index: false, follow: true },
  alternates: { canonical: "/start" },
};

export default function StartPage() {
  const list = [...offers]
    .sort((a, b) => a.order - b.order)
    .map((o) => ({ slug: o.slug, name: o.name, shortDesc: o.shortDesc }));

  return <BriefForm offers={list} />;
}
