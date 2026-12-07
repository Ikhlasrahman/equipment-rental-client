import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  reactCompiler: true,
  // next/image only loads pictures from hosts listed here. Equipment photos live on imgbb.
  images: {
    remotePatterns: [{ protocol: "https", hostname: "i.ibb.co" }],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
