import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/FinancialNews",
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
