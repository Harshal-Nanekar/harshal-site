import type { NextConfig } from "next";

// Note: "cacheComponents" and "partialPrefetching" were removed on purpose.
// They are experimental and make pages that read login cookies fail unless wrapped in <Suspense>.
const nextConfig: NextConfig = {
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
