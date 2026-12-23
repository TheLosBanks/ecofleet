import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Short shareable link for the digital sales flyer (emails, outreach).
  async redirects() {
    return [
      { source: "/flyer", destination: "/EcoFleet-Sales-Flyer-Digital.pdf", permanent: false },
      // 2027 Outlook survey closed 2026-12-22 at client request; the link is in sent emails, so land on the homepage.
      { source: "/2027outlook", destination: "/", permanent: false },
    ];
  },
};

export default nextConfig;
