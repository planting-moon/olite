import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // Lets pages show the skill sheets' own text.
  webpack(config) {
    config.module.rules.push({ test: /\.md$/, type: "asset/source" });
    return config;
  },
  async redirects() {
    return [
      // Without this, http://olite.dev is a second copy of the whole site.
      {
        source: "/:path*",
        has: [
          { type: "host", value: "olite.dev" },
          { type: "header", key: "x-forwarded-proto", value: "http" }
        ],
        destination: "https://olite.dev/:path*",
        permanent: true
      },
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.olite.dev" }],
        destination: "https://olite.dev/:path*",
        permanent: true
      },
      {
        source: "/skills/mobile-app-age-signals.md",
        destination: "/tools/app-age-signals",
        permanent: true
      },
      {
        source: "/skills/social-media-disclosures.md",
        destination: "/tools/social-media-disclosures",
        permanent: true
      },
      {
        source: "/compliance-foundations",
        destination: "/what-olite-checks",
        permanent: true
      }
    ];
  }
};

export default nextConfig;