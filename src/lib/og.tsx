import { ImageResponse } from "next/og";
import { grades } from "@/lib/grades";

export const ogSize = { width: 1200, height: 630 };
export const ogContentType = "image/png";

/**
 * §19 — generated OG images per page type. §12 also asks that the site survive
 * being screenshotted into a WhatsApp thread, and a link preview is the same
 * problem: it has to read at thumbnail size, in a chat, on a phone.
 *
 * So: plate ground, one big line, the grade strip as the signature. No
 * gradients, no logo lockup that disappears at 200px wide.
 */
export function ogCard({
  eyebrow,
  title,
  meta,
}: {
  eyebrow: string;
  title: string;
  meta?: string;
}) {
  /* Long titles have to stay on one card without overflowing it. */
  const size = title.length > 78 ? 56 : title.length > 46 ? 68 : 84;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#0C0B09",
          color: "#FBFAF7",
          padding: 72,
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: 20,
            letterSpacing: 6,
            textTransform: "uppercase",
            color: "rgba(251,250,247,0.6)",
          }}
        >
          <span>AImaginist Studio</span>
          <span>{eyebrow}</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: size, lineHeight: 1.04, letterSpacing: -2.5, maxWidth: 1000 }}>
            {title}
          </div>
          {meta ? (
            <div
              style={{
                marginTop: 26,
                fontSize: 24,
                letterSpacing: 3,
                textTransform: "uppercase",
                color: "rgba(251,250,247,0.62)",
              }}
            >
              {meta}
            </div>
          ) : null}
        </div>

        <div style={{ display: "flex", gap: 10 }}>
          {grades.map((g) => (
            <div key={g.id} style={{ width: 96, height: 12, background: g.swatch }} />
          ))}
        </div>
      </div>
    ),
    ogSize,
  );
}
