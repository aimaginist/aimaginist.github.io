export const dynamic = "force-static";

import { ImageResponse } from "next/og";

export const alt = "AImaginist Studio — animation and film studio in Kerala";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/**
 * §19 — generated OG images. The card has to survive being screenshotted into
 * a WhatsApp thread, which is how our work will actually be shared, so it is
 * built at plate-and-paper contrast rather than as a gradient.
 */
export default async function Image() {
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
          <span>Kerala, India</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 86, lineHeight: 1.02, letterSpacing: -3, maxWidth: 940 }}>
            Story-led film, held to a series standard.
          </div>
          <div
            style={{
              marginTop: 28,
              fontSize: 26,
              lineHeight: 1.4,
              maxWidth: 820,
              color: "rgba(251,250,247,0.7)",
            }}
          >
            Malayalam, Tamil and English — character canon locked, graded and mixed to broadcast
            spec.
          </div>
        </div>

        <div style={{ display: "flex", gap: 10 }}>
          {["#E8D9B4", "#C79A3E", "#A88B5C", "#D89B33", "#7B5C7A", "#2E3E52"].map((c) => (
            <div key={c} style={{ width: 96, height: 12, background: c }} />
          ))}
        </div>
      </div>
    ),
    size,
  );
}
