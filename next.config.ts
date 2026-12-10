import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/P-universe",
  assetPrefix: "/P-universe/",
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
