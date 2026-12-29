import type { NextConfig } from "next";

const config: NextConfig = {
  turbopack: { root: __dirname },
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [75, 85],
    deviceSizes: [390, 640, 828, 1080, 1440, 1920, 2560],
  },
};

export default config;
