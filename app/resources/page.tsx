import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Resources",
  description: "Practical guidance, industry trends, and operational insights to help organizations improve fleet performance.",
};

const CATEGORIES = [
  { name: "Articles", body: "Operational guidance and best practices for fleet teams." },
  { name: "Case Studies", body: "How organizations simplified operations with EcoFleet." },
  { name: "Industry Reports", body: "Trends and benchmarks across mission-critical fleets." },
  { name: "Webinars", body: "Live and on-demand sessions with our operations team." },
  { name: "Operational Insights", body: "Tactical takeaways to improve uptime and visibility." },
  { name: "Conference Presentations", body: "Talks and frameworks from industry events." },
];

export default function ResourcesPage() {
  return (
    <main>
      <PageHero
        eyebrow="Resources"
        title="Insights for Better Fleet Operations."
        subtitle="Practical guidance, industry trends, and operational insights designed to help organizations improve fleet performance."
      />
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 md:py-28">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {CATEGORIES.map((c, i) => (
            <Reveal key={c.name} delay={i * 100} className="h-full">
              <div className="h-full border border-charcoal/10 bg-white p-8 transition hover:border-blue">
                <h2 className="font-display text-lg font-700 text-blue-950">{c.name}</h2>
                <p className="mt-3 text-sm leading-relaxed text-charcoal/70">{c.body}</p>
                <p className="mt-5 font-display text-xs font-700 uppercase tracking-[0.18em] text-orange">Coming soon</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </main>
  );
}
