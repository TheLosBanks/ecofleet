import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";

export const metadata: Metadata = {
  title: "About",
  description: "EcoFleet is a Fleet Operations Partner helping organizations simplify, manage, and optimize complex fleet environments.",
};

export default function AboutPage() {
  return (
    <main>
      <PageHero
        eyebrow="About EcoFleet"
        title="Built Inside Fleet Operations."
        subtitle="EcoFleet is a Fleet Operations Partner helping organizations simplify, manage, and optimize complex fleet environments."
      />
      <section className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
        <h2 className="font-display text-3xl font-800 text-blue">Who We Are</h2>
        <div className="mt-5 space-y-4 leading-relaxed text-charcoal/80">
          <p>
            EcoFleet was built on a simple belief: fleet operations should be
            easier to manage. Organizations shouldn&apos;t have to coordinate
            multiple vendors, disconnected systems, and fragmented support models
            just to keep transportation operations running efficiently.
          </p>
          <p>
            EcoFleet exists to remove that complexity. Through integrated washing,
            maintenance, operational support, and reporting solutions, we become
            an extension of our clients&apos; teams, improving visibility,
            accountability, and performance across the fleet lifecycle.
          </p>
        </div>
      </section>
      <section className="bg-blue-950 text-white">
        <div className="mx-auto max-w-4xl px-4 py-16 text-center sm:px-6">
          <h2 className="font-display text-sm font-700 uppercase tracking-[0.2em] text-orange">Our Approach</h2>
          <p className="mt-4 font-display text-4xl font-800 leading-tight sm:text-5xl">
            One Partner.<br />One System.<br />Simplified Fleet Operations.
          </p>
          <p className="mx-auto mt-6 max-w-xl text-white/80">
            Everything we do is built around improving operational efficiency
            while reducing management burden.
          </p>
          <Link href="/contact" className="mt-8 inline-block rounded-md bg-orange px-7 py-3.5 font-bold text-white transition hover:bg-orange-600">
            Schedule a Conversation
          </Link>
        </div>
      </section>
    </main>
  );
}
