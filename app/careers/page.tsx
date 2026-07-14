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
        title="Join a Team That Keeps Operations Moving."
        subtitle="We're building a team of problem-solvers, operators, and professionals who thrive on helping clients succeed."
      />
      <div className="mx-auto max-w-5xl px-4 py-20 sm:px-6 md:py-28">
        <Reveal>
          <h2 className="font-display text-3xl font-800 tracking-tight text-blue-950 sm:text-4xl">Our Culture</h2>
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
        <Reveal>
          <div className="mt-14 bg-blue-950 px-8 py-14 text-center text-white">
            <h2 className="font-display text-2xl font-800 tracking-tight sm:text-3xl">Interested in joining us?</h2>
            <p className="mx-auto mt-4 max-w-xl text-lg text-white/80">
              We&apos;re always looking for operators and professionals who care
              about doing the work right. Reach out and introduce yourself.
            </p>
            <Link href="/contact" className="mt-8 inline-block bg-orange px-9 py-4 font-display text-sm font-700 uppercase tracking-[0.2em] text-white transition hover:bg-orange-600">
              Get in Touch
            </Link>
          </div>
        </Reveal>
      </div>
    </main>
  );
}
