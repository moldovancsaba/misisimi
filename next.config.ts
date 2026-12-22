import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async rewrites() { return { beforeFiles: [
    { source: "/preview", destination: "/comic/index.html" },
    { source: "/preview/hu", destination: "/comic/hu.html" }
  ] }; }
};

export default nextConfig;
