import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  typescript: {
    ignoreBuildErrors: true,
  },
  reactStrictMode: false,
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "loremflickr.com",
      },
      {
        protocol: "https",
        hostname: "cdn.loremflickr.com",
      },
      {
        protocol: "https",
        hostname: "assets.kitabisa.cc",
      },
      {
        protocol: "https",
        hostname: "imgix.kitabisa.com",
      },
    ],
  },
};

export default nextConfig;
