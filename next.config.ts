import type { NextConfig } from 'next';

// Fully static site: every route is prerendered at build time into `out/`.
const nextConfig: NextConfig = {
  output: 'export',
  // The starter images are already sized and compressed; static export has no image server.
  images: { unoptimized: true },
};

export default nextConfig;
