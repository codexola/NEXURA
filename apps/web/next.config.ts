import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // Images are self-hosted under /public/images. Disable the optimizer so the
  // build never depends on a native sharp binary in constrained environments.
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
