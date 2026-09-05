import { NextResponse } from "next/server";
import { headers } from "next/headers";
import { presignUpload, storageConfigured, MAX_UPLOAD_BYTES } from "@/lib/storage";
import { limitBrief } from "@/lib/rate-limit";

export const runtime = "nodejs";

/**
 * Issues a short-lived signed PUT so the browser can upload a deck straight to
 * object storage. Rate limited on the same key as the brief itself, so this
 * cannot be used as an open upload endpoint.
 */
export async function POST(request: Request) {
  if (!storageConfigured) {
    return NextResponse.json(
      { error: "Attachments are not available right now — send it on WhatsApp instead." },
      { status: 503 },
    );
  }

  const h = await headers();
  const ip = h.get("x-forwarded-for")?.split(",")[0]?.trim() || h.get("x-real-ip") || "unknown";
  const { success } = await limitBrief(`upload:${ip}`);
  if (!success) {
    return NextResponse.json({ error: "Too many uploads. Try again in an hour." }, { status: 429 });
  }

  let body: { contentType?: string; size?: number };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Malformed request." }, { status: 400 });
  }

  if (!body.contentType || typeof body.size !== "number") {
    return NextResponse.json({ error: "Tell us the file type and size." }, { status: 400 });
  }
  if (body.size > MAX_UPLOAD_BYTES) {
    return NextResponse.json(
      { error: `That file is over ${Math.round(MAX_UPLOAD_BYTES / 1024 / 1024)} MB.` },
      { status: 413 },
    );
  }

  try {
    const { url, key } = await presignUpload(body.contentType, body.size);
    return NextResponse.json({ url, key });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Could not prepare the upload." },
      { status: 400 },
    );
  }
}
