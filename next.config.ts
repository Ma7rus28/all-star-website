import type { NextConfig } from "next";

const DAY = 60 * 60 * 24

const nextConfig: NextConfig = {
  // Resized pictures are kept for a day (default: 4 hours). A picture replaced under the same file name can
  // show its old version for up to that long; give a new picture a new name to see it at once.
  images: { minimumCacheTTL: DAY },
  // By default browsers re-check these files on every visit.
  async headers() {
    const cache = (value: string) => [{ key: "Cache-Control", value }]
    return [
      { source: "/images/:path*", headers: cache(`public, max-age=${DAY}, stale-while-revalidate=${7 * DAY}`) },
      { source: "/videos/:path*", headers: cache(`public, max-age=${DAY}, stale-while-revalidate=${7 * DAY}`) },
      {
        source: "/search-index/:path*",
        headers: [...cache("public, max-age=600, stale-while-revalidate=3600"), { key: "X-Robots-Tag", value: "noindex" }],
      },
    ]
  },
  // The card payment page was removed; send old links and bookmarks to the quote page.
  async redirects() {
    return [
      // These folders have no page of their own.
      { source: "/:lang(en|ar)/products", destination: "/:lang#catalogue", permanent: true },
      { source: "/:lang(en|ar)/riyadh", destination: "/:lang/services", permanent: true },
      { source: "/:lang(en|ar)/industries", destination: "/:lang/services", permanent: true },
      { source: "/:lang(en|ar)/pay/:path*", destination: "/:lang/contact", permanent: true },
      { source: "/:lang(en|ar)/pay", destination: "/:lang/contact", permanent: true },
    ]
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
