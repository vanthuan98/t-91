import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static content only: `next build` emits plain HTML/CSS/JS into `out/`, no Node server needed.
  output: "export",
  // The default image optimizer needs a server; images are pre-sized local JPGs anyway.
  images: { unoptimized: true },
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
