import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Short shareable link for the digital sales flyer (emails, outreach).
  async redirects() {
    return [{ source: "/flyer", destination: "/EcoFleet-Sales-Flyer-Digital.pdf", permanent: false }];
  },
};

export default nextConfig;
