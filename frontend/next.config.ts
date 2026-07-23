import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // react-leaflet's MapContainer doesn't tolerate React Strict Mode's dev-only
  // double-invoke of effects (throws "Map container is being reused by another
  // instance"). This only affects `next dev`, never production builds.
  reactStrictMode: false,
};

export default nextConfig;
