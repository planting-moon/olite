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
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.olite.dev" }],
        destination: "https://olite.dev/:path*",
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