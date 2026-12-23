import { ISSUES_SOCIAL_JPEG_BASE64 } from "./image-data";

export const runtime = "nodejs";

// Serves the issues index social preview image.
// Rewritten from /brand/social-preview-issues.jpg (see next.config.ts).
export function GET() {
  const bytes = Buffer.from(ISSUES_SOCIAL_JPEG_BASE64, "base64");
  return new Response(new Uint8Array(bytes), {
    headers: {
      "Content-Type": "image/jpeg",
      "Cache-Control": "public, max-age=31536000, immutable",
    },
  });
}
