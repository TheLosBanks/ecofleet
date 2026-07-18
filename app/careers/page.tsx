import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Careers",
  description: "Join a team of problem-solvers, operators, and professionals who thrive on helping clients succeed.",
};

const CULTURE = [
  "Accountability",
  "Growth",
  "Teamwork",
  "Operational Excellence",
  "Innovation",
  "Service",
];

export default function CareersPage() {
  return (
    <main>
      <PageHero
        eyebrow="Careers"
        title="Join a Team That Makes Operations Simpler."
        subtitle="At EcoFleet, we're in the business of efficiency. Every improvement we make helps our customers reclaim time, reduce complexity, and focus resources where they matter most."
      />
      <div className="mx-auto max-w-5xl px-4 py-20 sm:px-6 md:py-28">
        {/* R3: Join Us moved to the top of the page */}
        <Reveal>
          <div className="bg-blue-950 px-8 py-14 text-center text-white">
            <h2 className="font-display text-2xl font-800 tracking-tight sm:text-3xl">Interested in joining us?</h2>
            <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-white/80">
              We believe being helpful is a competitive advantage. We challenge
              outdated processes, simplify operations, and continuously look for
              smarter ways to serve. If you enjoy solving problems, improving
              systems, and making a measurable impact, you&apos;ll fit right in.
            </p>
            <Link href="/contact" className="mt-8 inline-block bg-orange px-9 py-4 font-display text-sm font-700 uppercase tracking-[0.2em] text-white transition hover:bg-orange-600">
              Get in Touch
            </Link>
          </div>
        </Reveal>

        <Reveal>
          <h2 className="mt-16 font-display text-3xl font-800 tracking-tight text-blue-950 sm:text-4xl">Our Culture</h2>
        </Reveal>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {CULTURE.map((c, i) => (
            <Reveal key={c} delay={i * 90} className="h-full">
              <div className="h-full border-l-2 border-orange bg-gray px-6 py-5 font-display text-lg font-700 text-charcoal">
                {c}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </main>
  );
}
