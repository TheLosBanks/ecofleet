import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";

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
      <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6">
        <h2 className="font-display text-3xl font-800 text-blue">Our Culture</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {CULTURE.map((c) => (
            <div key={c} className="rounded-xl border-l-4 border-orange bg-gray px-5 py-4 font-display font-700 text-charcoal">
              {c}
            </div>
          ))}
        </div>
        <div className="mt-12 rounded-2xl bg-blue-950 px-8 py-10 text-center text-white">
          <h2 className="font-display text-2xl font-800">Interested in joining us?</h2>
          <p className="mx-auto mt-3 max-w-xl text-white/80">
            We&apos;re always looking for operators and professionals who care
            about doing the work right. Reach out and introduce yourself.
          </p>
          <Link href="/contact" className="mt-6 inline-block rounded-md bg-orange px-7 py-3.5 font-bold text-white transition hover:bg-orange-600">
            Get in Touch
          </Link>
        </div>
      </div>
    </main>
  );
}
