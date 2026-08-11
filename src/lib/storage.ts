import { randomUUID } from "node:crypto";
import {
  DeleteObjectCommand,
  PutObjectCommand,
  S3Client,
} from "@aws-sdk/client-s3";

// Vercel Functions accept request bodies up to 4.5 MB. Profile images arrive
// as base64 JSON (roughly 4/3 of the decoded size), so keep the decoded limit
// comfortably below that platform boundary.
const MAX_PROFILE_IMAGE_BYTES = 3 * 1024 * 1024;
const supportedTypes = new Map([
  ["image/jpeg", "jpg"],
  ["image/png", "png"],
  ["image/webp", "webp"],
  ["image/gif", "gif"],
]);

function getStorageConfig() {
  const endpoint = process.env.AWS_ENDPOINT_URL_S3?.replace(/\/$/, "");
  const region = process.env.AWS_REGION;
  const accessKeyId = process.env.AWS_ACCESS_KEY_ID;
  const secretAccessKey = process.env.AWS_SECRET_ACCESS_KEY;
  const bucket = process.env.NEON_STORAGE_BUCKET;

  if (!endpoint || !region || !accessKeyId || !secretAccessKey || !bucket) {
    throw new Error("Neon Object Storage is not configured");
  }

  return { endpoint, region, accessKeyId, secretAccessKey, bucket };
}

function createStorageClient() {
  const config = getStorageConfig();

  return {
    ...config,
    client: new S3Client({
      region: config.region,
      endpoint: config.endpoint,
      credentials: {
        accessKeyId: config.accessKeyId,
        secretAccessKey: config.secretAccessKey,
      },
      forcePathStyle: true,
      requestChecksumCalculation: "WHEN_REQUIRED",
    }),
  };
}

function parseImageDataUrl(dataUrl: string) {
  const match = /^data:(image\/[a-z0-9.+-]+);base64,([a-z0-9+/=\r\n]+)$/i.exec(
    dataUrl,
  );

  if (!match) {
    throw new Error("Profile image must be a valid base64 image");
  }

  const contentType = match[1].toLowerCase();
  const extension = supportedTypes.get(contentType);
  if (!extension) {
    throw new Error("Profile image must be JPEG, PNG, WebP, or GIF");
  }

  const body = Buffer.from(match[2], "base64");
  if (body.length === 0 || body.length > MAX_PROFILE_IMAGE_BYTES) {
    throw new Error("Profile image must be smaller than 3 MB");
  }

  return { body, contentType, extension };
}

export async function uploadProfileImage(dataUrl: string, userId: string) {
  const { body, contentType, extension } = parseImageDataUrl(dataUrl);
  const { client, bucket, endpoint } = createStorageClient();
  const key = `user-profiles/${userId}/${randomUUID()}.${extension}`;

  await client.send(
    new PutObjectCommand({
      Bucket: bucket,
      Key: key,
      Body: body,
      ContentType: contentType,
      CacheControl: "public, max-age=31536000, immutable",
    }),
  );

  return `${endpoint}/${bucket}/${key}`;
}

export async function deleteProfileImage(imageUrl: string | null | undefined) {
  if (!imageUrl) return;

  const endpoint = process.env.AWS_ENDPOINT_URL_S3?.replace(/\/$/, "");
  const bucket = process.env.NEON_STORAGE_BUCKET;
  if (!endpoint || !bucket) return;

  const prefix = `${endpoint}/${bucket}/`;
  if (!imageUrl.startsWith(prefix)) return;

  const key = imageUrl.slice(prefix.length);
  if (!key.startsWith("user-profiles/")) return;

  const { client } = createStorageClient();
  await client.send(new DeleteObjectCommand({ Bucket: bucket, Key: key }));
}
