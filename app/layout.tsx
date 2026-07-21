import type { Metadata } from "next";
import { Montserrat, Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { BRAND, SITE_URL } from "@/lib/brand";

const montserrat = Montserrat({ variable: "--font-montserrat", subsets: ["latin"], weight: ["500", "600", "700", "800"] });
const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "EcoFleet | Fleet Operations, Simplified. Your Fleet Operations Partner",
    template: "%s | EcoFleet",
  },
  description:
    "EcoFleet is a Fleet Operations Partner that helps organizations simplify, manage, and optimize complex fleet operations through integrated washing, maintenance, and support. One partner, one system.",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: BRAND.name,
    title: "EcoFleet | Fleet Operations, Simplified.",
    description: BRAND.promise,
    images: [{ url: "/img/ops-intel.jpg", width: 1200, height: 630, alt: "EcoFleet — Fleet Operations, Simplified." }],
  },
  twitter: {
    card: "summary_large_image",
    title: "EcoFleet | Fleet Operations, Simplified.",
    description: BRAND.promise,
    images: ["/img/ops-intel.jpg"],
  },
  robots: { index: true, follow: true },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${SITE_URL}/#org`,
  name: BRAND.legalName,
  url: SITE_URL,
  slogan: BRAND.primaryMessage,
  description:
    "Fleet Operations Partner delivering integrated washing, maintenance, and support across airports, healthcare, higher education, municipal, hospitality, and commercial fleets.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${montserrat.variable} ${inter.variable} h-full antialiased`}>
      <head>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body className="flex min-h-full flex-col font-sans">
        <Header />
        <div className="flex-1">{children}</div>
        <Footer />
      </body>
    </html>
  );
}
