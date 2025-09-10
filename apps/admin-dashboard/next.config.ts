import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "upload.wikimedia.org",
        port: "",
        pathname: "/**",
      },
    ],
  },
  eslint: {
    ignoreDuringBuilds: true, // desativa ESLint no build
  },
  typescript: {
    ignoreBuildErrors: true, // desativa checagem de tipos do Next.js no build
  },
};

export default nextConfig;
