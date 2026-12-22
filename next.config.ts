import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async rewrites() {
    return {
      beforeFiles: [
        { source: "/en", destination: "/comic/index.html" },
        { source: "/hu", destination: "/comic/index.html" },
        { source: "/preview", destination: "/comic/index.html" },
        { source: "/preview/hu", destination: "/comic/index.html" },
      ],
    };
  },
  async headers() {
    return [
      {
        source: "/preview/:path*",
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
    ];
  },
};

export default nextConfig;
