import type { NextConfig } from "next";
import { siteOrigin } from "./src/lib/deployment";

const config: NextConfig = {
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [75, 85],
    deviceSizes: [390, 640, 750, 828, 1080, 1440, 1920, 2560],
    imageSizes: [32, 48, 64, 96, 128, 256, 320],
    minimumCacheTTL: 86400,
    localPatterns: ["/products/**", "/campaign/**", "/editorial/**"].map((pathname) => ({
      pathname,
      search: "",
    })),
  },
  async redirects() {
    return [
      {
        source: "/products/contour/:variant/contour-:file",
        destination: "/products/bloom/:variant/bloom-:file",
        permanent: true,
      },
      {
        source: "/:group(campaign|editorial)/contour/contour-:file",
        destination: "/:group/bloom/bloom-:file",
        permanent: true,
      },
      {
        source: "/timepieces/contour-:finish",
        destination: "/timepieces/bloom-:finish",
        permanent: true,
      },
      {
        source: "/journal/the-design-of-contour",
        destination: "/journal/the-design-of-bloom",
        permanent: true,
      },
      {
        source: "/collections/contour",
        destination: "/timepieces?collection=bloom",
        permanent: true,
      },
    ];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          ...(!siteOrigin ? [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] : []),
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=(), payment=()",
          },
        ],
      },
    ];
  },
  devIndicators: false,
  agentRules: false,
  turbopack: { root: import.meta.dirname },
};
export default config;
