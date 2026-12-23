import { SOCIAL_PRICING_DOOMED_HU_JPEG_BASE64 } from "./image-data";

export const runtime = "nodejs";

// Serves the DOOMED pricing Hungarian social preview image.
// Rewritten from /brand/social-preview-pricing-doomed-hu.jpg (see next.config.ts).
export function GET() {
  const bytes = Buffer.from(SOCIAL_PRICING_DOOMED_HU_JPEG_BASE64, "base64");
  return new Response(new Uint8Array(bytes), {
    headers: {
      "Content-Type": "image/jpeg",
      "Cache-Control": "public, max-age=31536000, immutable",
    },
  });
}
