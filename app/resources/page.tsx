import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Resources",
  description: "Practical guidance, industry trends, and operational insights to help organizations improve fleet performance.",
};

// R3 (Kristin): four resource categories, content slots ready for articles.
const CATEGORIES = [
  { name: "Industry Reports", body: "Trends and benchmarks across mission-critical fleets." },
  { name: "Operational Insights", body: "Tactical takeaways to improve uptime and visibility." },
  { name: "Articles", body: "Operational guidance and best practices for fleet teams." },
  { name: "Webinars", body: "Live and on-demand sessions with our operations team." },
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
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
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

        {/* Featured article slot (placeholder content, ready for real articles) */}
        <Reveal>
          <div className="mt-16 grid overflow-hidden border border-charcoal/10 bg-white lg:grid-cols-[1fr_1.2fr]">
            <div className="relative min-h-[240px]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/img/utility-vans.png" alt="" className="absolute inset-0 h-full w-full object-cover" />
            </div>
            <div className="p-9 sm:p-12">
              <p className="font-display text-xs font-700 uppercase tracking-[0.25em] text-blue">Featured · Operational Insights</p>
              <h2 className="mt-4 font-display text-2xl font-800 leading-snug tracking-tight text-blue-950 sm:text-3xl">
                Five Signs Your Fleet Has Outgrown the Multi-Vendor Model
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-charcoal/70">
                When admin hours climb and visibility drops, the problem usually
                is not your team. It is the model. Full article coming soon.
              </p>
              <Link href="/contact" className="mt-7 inline-flex items-center gap-2 font-display text-sm font-700 uppercase tracking-[0.18em] text-blue transition hover:text-orange">
                Talk With Our Team <span aria-hidden="true">&rarr;</span>
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </main>
  );
}
