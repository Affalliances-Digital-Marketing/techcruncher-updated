import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Production runs `release/server.js`, a self-contained build assembled in CI.
  // ISR writes to `.next/cache` beside it, so that directory must be writable.
  output: "standalone",
  reactStrictMode: true,
  poweredByHeader: false,
  async redirects() {
    return [
      // The design language names the article route /article/:slug; /news/:slug
      // is canonical because that is what the previous site already published.
      { source: "/article/:slug", destination: "/news/:slug", permanent: true },
      { source: "/admin", destination: "/admin/dashboard", permanent: false },
    ];
  },
};

export default nextConfig;
