import "server-only";
import { S3Client, PutObjectCommand } from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";

/**
 * §13 — file uploads go to S3-compatible object storage (R2), never into the
 * database. Extension allowlist, size cap, signed URLs, documented retention.
 *
 * The browser uploads directly to storage with a short-lived signed PUT, so a
 * deck never passes through our server and never lands in a request body we
 * would then have to be careful about.
 */

export const MAX_UPLOAD_BYTES = 25 * 1024 * 1024; // 25 MB

export const ALLOWED = {
  "application/pdf": "pdf",
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
  "video/mp4": "mp4",
  "application/vnd.openxmlformats-officedocument.presentationml.presentation": "pptx",
  "application/msword": "doc",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document": "docx",
} as const;

export type AllowedType = keyof typeof ALLOWED;

export const storageConfigured = Boolean(
  process.env.S3_ENDPOINT &&
    process.env.S3_BUCKET &&
    process.env.S3_ACCESS_KEY_ID &&
    process.env.S3_SECRET_ACCESS_KEY,
);

function client() {
  return new S3Client({
    region: process.env.S3_REGION ?? "auto",
    endpoint: process.env.S3_ENDPOINT,
    credentials: {
      accessKeyId: process.env.S3_ACCESS_KEY_ID!,
      secretAccessKey: process.env.S3_SECRET_ACCESS_KEY!,
    },
  });
}

export async function presignUpload(contentType: string, size: number) {
  if (!storageConfigured) throw new Error("Object storage is not configured");
  if (!(contentType in ALLOWED)) throw new Error("That file type is not accepted");
  if (size <= 0 || size > MAX_UPLOAD_BYTES) throw new Error("That file is too large");

  const ext = ALLOWED[contentType as AllowedType];
  /* Briefs are retained on the same schedule as the enquiry they belong to.
     The date prefix is what makes a scheduled lifecycle rule possible. */
  const key = `briefs/${new Date().toISOString().slice(0, 10)}/${crypto.randomUUID()}.${ext}`;

  const url = await getSignedUrl(
    client(),
    new PutObjectCommand({
      Bucket: process.env.S3_BUCKET!,
      Key: key,
      ContentType: contentType,
      ContentLength: size,
    }),
    { expiresIn: 300 },
  );

  return { url, key };
}
