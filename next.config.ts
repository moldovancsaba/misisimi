import type { NextConfig } from "next";
import registry from "./comic-issues.json";

const published = registry.filter(issue => issue.status === "published").sort((a, b) => b.published.localeCompare(a.published) || b.number - a.number);
const latest = published[0];
if (!latest) throw new Error("No published comic issue");
const available = published;

const nextConfig: NextConfig = {
  async rewrites() {
    return {
      beforeFiles: [
        { source: "/", destination: latest.destination },
        { source: "/issues", destination: "/comic/archive.html" },
        { source: "/issues/hu", destination: "/comic/archive-hu.html" },
        { source: "/issue/3/hu", destination: "/comic/issue-3/index-hu.html" },
        { source: "/issue/1/hu", destination: "/comic/hu.html" },
        ...available.map(issue => ({ source: `/issue/${issue.number}`, destination: issue.destination })),
        { source: "/en", destination: "/comic/index.html" },
        { source: "/hu", destination: "/comic/hu.html" },
        { source: "/preview/issue/3", destination: "/comic/issue-3/index.html" },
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
        source: "/issue/2",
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
