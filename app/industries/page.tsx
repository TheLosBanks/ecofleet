import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import { INDUSTRIES } from "@/lib/brand";

export const metadata: Metadata = {
  title: "Industries",
  description: "EcoFleet delivers scalable support models tailored to the operational realities of airports, healthcare, higher education, municipal, hospitality, and commercial fleets.",
};

export default function IndustriesPage() {
  return (
    <main>
      <PageHero
        eyebrow="Industries"
        title="Operational Support Built for Complex Environments."
        subtitle="Every industry has unique transportation challenges. EcoFleet delivers scalable support models tailored to the operational realities of each environment."
      />
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {INDUSTRIES.map((i) => (
            <div key={i.name} className="rounded-xl border-t-4 border-blue bg-white p-6 shadow-sm">
              <h2 className="font-display text-xl font-700 text-blue">{i.name}</h2>
              <p className="mt-2 text-sm leading-relaxed text-charcoal/70">{i.body}</p>
            </div>
          ))}
        </div>
        <div className="mt-12 rounded-2xl bg-blue-950 px-8 py-10 text-center text-white">
          <h2 className="font-display text-2xl font-800">Don&apos;t see your environment?</h2>
          <p className="mx-auto mt-3 max-w-xl text-white/80">
            EcoFleet builds scalable support models around the operational
            realities of any fleet. Let&apos;s talk about yours.
          </p>
          <Link href="/contact" className="mt-6 inline-block rounded-md bg-orange px-7 py-3.5 font-bold text-white transition hover:bg-orange-600">
            Schedule a Conversation
          </Link>
        </div>
      </div>
    </main>
  );
}
