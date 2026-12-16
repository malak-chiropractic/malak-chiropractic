import type { NextConfig } from "next";

// STATIC_EXPORT=1 produces a static preview build (no API routes, no CMS admin).
// Production on Vercel uses the normal server build so the contact form and CMS work.
const isStaticExport = process.env.STATIC_EXPORT === "1";

const nextConfig: NextConfig = {
  // Classic static generation suits a content site; every page is prerendered at build time.
  cacheComponents: false,
  // Fixed build ID so an unchanged page builds byte-identical, letting live Wix updates send only real changes.
  generateBuildId: async () => "5YV_-Um7sy6XkbOl0rgPg",
  partialPrefetching: false,
  ...(isStaticExport
    ? { output: "export" as const, trailingSlash: true, images: { unoptimized: true } }
    : {}),
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  ...(isStaticExport ? {} : { headers: async () => [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ] }),
};

export default nextConfig;
