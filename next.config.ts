import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Placeholder photos come from Lorem Picsum. Replace with your own CDN host later.
    remotePatterns: [
      { protocol: "https", hostname: "picsum.photos" },
      { protocol: "https", hostname: "fastly.picsum.photos" },
    ],
  },
};

export default nextConfig;
