import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Short shareable link for the digital sales flyer (emails, outreach).
  async redirects() {
    return [
      { source: "/flyer", destination: "/EcoFleet-Sales-Flyer-Digital.pdf", permanent: false },
      // 2027 Outlook survey is a separate Netlify app; its API calls are relative, so redirect (don't proxy).
      { source: "/2027outlook", destination: "https://ecofleet-2027-industry-outlook-survey.netlify.app/", permanent: false },
    ];
  },
};

export default nextConfig;
