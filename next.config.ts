import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async rewrites() {
    return {
      beforeFiles: [
        { source: "/en", destination: "/comic/index.html" },
        { source: "/hu", destination: "/comic/hu.html" },
        { source: "/preview", destination: "/comic/index.html" },
        { source: "/preview/hu", destination: "/comic/hu.html" },
        { source: "/doomed", destination: "/comic/doomed.html" },
      { source: "/pricing", destination: "/pricing.html" },
      { source: "/pricing/doomed", destination: "/pricing-doomed.html" },
      { source: "/brand/social-preview-pricing-doomed.jpg", destination: "/api/pricing-doomed-social" },
        { source: "/brand/social-preview-doomed.jpg", destination: "/api/doomed-social" },
      { source: "/brand/social-preview-pricing.jpg", destination: "/api/pricing-social" },
      ],
    };
  },
  async headers() {
    return [
      {
        source: "/preview/:path*",
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
      {
        source: "/doomed",
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
      {
        source: "/pricing/doomed",
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
    ];
  },
};

export default nextConfig;
