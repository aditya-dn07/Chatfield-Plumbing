import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: false,
  poweredByHeader: false,
  trailingSlash: true,
  devIndicators: false,
  images: { formats: ["image/avif", "image/webp"], qualities: [75, 90] },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          // The local foundation is never an indexable production release.
          { key: "X-Robots-Tag", value: "noindex, nofollow, noarchive" },
        ],
      },
    ];
  },
};

export default nextConfig;
