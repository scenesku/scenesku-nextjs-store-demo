import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "scenesku.com",
      },
      {
        protocol: "https",
        hostname: "cdn.scenesku.com",
      },
    ],
  },
};

export default nextConfig;
