import type { NextConfig } from "next";
import { siteOrigin } from "./src/lib/deployment";

const config: NextConfig = {
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [390, 640, 750, 828, 1080, 1440, 1920, 2560],
    imageSizes: [32, 48, 64, 96, 128, 256, 320],
    minimumCacheTTL: 86400,
    localPatterns: ["/products/**", "/campaign/**", "/editorial/**"].map((pathname) => ({
      pathname,
      search: "",
    })),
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
