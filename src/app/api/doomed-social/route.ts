import { SOCIAL_DOOMED_JPEG_BASE64 } from "./image-data";

export const runtime = "nodejs";

// Serves the DOOMED EDITION social preview image.
// Rewritten from /brand/social-preview-doomed.jpg (see next.config.ts).
export function GET() {
  const bytes = Buffer.from(SOCIAL_DOOMED_JPEG_BASE64, "base64");
  return new Response(new Uint8Array(bytes), {
    headers: {
      "Content-Type": "image/jpeg",
      "Cache-Control": "public, max-age=31536000, immutable",
    },
  });
}
