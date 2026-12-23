import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async rewrites() {
    return {
      beforeFiles: [
        { source: "/", destination: "/comic/issue-3/index.html" },
        { source: "/en", destination: "/comic/index.html" },
        { source: "/hu", destination: "/comic/hu.html" },
        { source: "/preview", destination: "/comic/index.html" },
        { source: "/preview/hu", destination: "/comic/hu.html" },
        { source: "/doomed", destination: "/comic/doomed.html" },
      { source: "/pricing", destination: "/pricing.html" },
      { source: "/pricing/doomed", destination: "/pricing-doomed.html" },
      { source: "/doomed/hu", destination: "/comic/doomed-hu.html" },
      { source: "/pricing/doomed/hu", destination: "/pricing-doomed-hu.html" },
      { source: "/brand/social-preview-doomed-hu.jpg", destination: "/api/doomed-social-hu" },
      { source: "/brand/social-preview-pricing-doomed-hu.jpg", destination: "/api/pricing-doomed-social-hu" },
      { source: "/brand/social-preview-pricing-doomed.jpg", destination: "/api/pricing-doomed-social" },
        { source: "/brand/social-preview-doomed.jpg", destination: "/api/doomed-social" },
      { source: "/brand/social-preview-pricing.jpg", destination: "/api/pricing-social" },
      { source: "/issue/3", destination: "/comic/issue-3/index.html" },
      { source: "/issue/3/hu", destination: "/comic/issue-3/hu.html" },
      { source: "/issue/2", destination: "/comic/doomed.html" },
      { source: "/issue/2/hu", destination: "/comic/doomed-hu.html" },
      { source: "/issue/1", destination: "/comic/index.html" },
      { source: "/issue/1/hu", destination: "/comic/hu.html" },
      { source: "/issues", destination: "/issues.html" },
      { source: "/issues/hu", destination: "/issues-hu.html" },
      { source: "/brand/social-preview-issues.jpg", destination: "/api/issues-social" },
      { source: "/brand/social-preview-issues-hu.jpg", destination: "/api/issues-social-hu" },
      { source: "/brand/social-preview-issue-3.jpg", destination: "/api/issue-3-social" },
      { source: "/brand/social-preview-issue-3-hu.jpg", destination: "/api/issue-3-social-hu" },
      { source: "/brand/social-preview-hu.jpg", destination: "/api/issue-1-social-hu" },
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
      {
        source: "/doomed/hu",
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
      {
        source: "/issue/2",
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
      {
        source: "/issue/2/hu",
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
      {
        source: "/pricing/doomed/hu",
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
    ];
  },
};

export default nextConfig;
