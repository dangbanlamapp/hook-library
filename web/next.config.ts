import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  // The hook library is the front page. /hooks and /library are its old addresses (query strings carry over).
  // Temporary, because /hooks is a page again if the marketing homepage (components/HomePage.tsx) returns.
  async redirects() {
    return [
      { source: "/hooks", destination: "/", permanent: false },
      { source: "/library", destination: "/", permanent: false },
      { source: "/library/:slug", destination: "/hooks/:slug", permanent: true },
    ];
  },
};

export default nextConfig;
