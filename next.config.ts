import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // Emits .next/standalone with only the files the server actually needs,
  // which is what keeps the Docker runtime stage small.
  output: "standalone",
  images: {
    formats: ["image/avif", "image/webp"],
  },
  // three.js ships untranspiled ESM examples; keep the transpile hint explicit.
  transpilePackages: ["three"],
  async headers() {
    const noindex = [{ key: "X-Robots-Tag", value: "noindex, nofollow" }];
    return [
      { source: "/cv", headers: noindex },
      { source: "/cv/:path*", headers: noindex },
    ];
  },
};

export default nextConfig;
