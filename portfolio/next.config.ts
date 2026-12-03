import type { NextConfig } from "next";
import path from "node:path";

const nextConfig: NextConfig = {
  // This app lives inside the Pixvora folder; keep Next from treating the parent as the workspace root.
  turbopack: { root: path.resolve(__dirname) },
  outputFileTracingRoot: path.resolve(__dirname),
  // Static export: `npm run build` writes plain HTML/CSS/JS to out/, which Render serves as a static site.
  output: "export",
  // /work/pixvora/ -> work/pixvora/index.html, so every page resolves on a static host.
  trailingSlash: true,
  // No image server on a static host; screenshots are already sized JPEGs.
  images: { unoptimized: true },
};

export default nextConfig;
