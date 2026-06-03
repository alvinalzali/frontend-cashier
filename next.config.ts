import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: false,
  images: { unoptimized: true },
  basePath: "/matdash-nextjs",
  assetPrefix: "/matdash-nextjs",
  output: 'export',
  trailingSlash: true
};

export default nextConfig;
