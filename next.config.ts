import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Serve static images directly; avoid using Vercel's image-optimization quota.
  images: {
    unoptimized: true,
  },
  cacheComponents: true,
  partialPrefetching: true,
  async redirects() {
    return [
      { source: "/projects", destination: "/project", permanent: false },
      { source: "/projects/:slug", destination: "/project/:slug", permanent: false },
      { source: "/testimonials", destination: "/testimonial", permanent: false },
    ];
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
