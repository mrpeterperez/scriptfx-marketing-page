import type { NextConfig } from "next";
// A static site on Cloudflare Pages: security headers live in public/_headers and the form endpoint in functions/.
const nextConfig: NextConfig = {
  ...(process.env.NODE_ENV === "development" ? {
    async rewrites() {
      const upstream = process.env.SCRIPTFX_API_URL;
      return upstream ? [
        { source: "/api/film-grain", destination: new URL("/api/public/film-grain", upstream).href },
        { source: "/api/film-grain/plates/:file", destination: new URL("/api/public/film-grain/plates/:file", upstream).href },
      ] : [];
    },
  } : { output: "export" }),
  images: { unoptimized: true },
  poweredByHeader: false,
  // Lets phones on the local network load dev scripts (dev server only).
  allowedDevOrigins: ["127.0.0.1", "192.168.1.202", "192.168.1.197"],
};
export default nextConfig;
