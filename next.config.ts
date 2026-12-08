import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    unoptimized: true,
  },
  serverExternalPackages: ["sql.js"],
  outputFileTracingIncludes: {
    "/api/**": [
      "./data/**/*",
      "./node_modules/sql.js/dist/sql-wasm.wasm",
    ],
  },
};

export default nextConfig;
