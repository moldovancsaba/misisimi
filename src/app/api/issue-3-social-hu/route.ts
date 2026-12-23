import { ISSUE3_SOCIAL_HU_JPEG_BASE64 } from "./image-data";

export function GET() {
  const bytes = Buffer.from(ISSUE3_SOCIAL_HU_JPEG_BASE64, "base64");
  return new Response(bytes, {
    headers: {
      "Content-Type": "image/jpeg",
      "Cache-Control": "public, max-age=86400",
    },
  });
}
