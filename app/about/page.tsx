import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";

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
      <section className="mx-auto max-w-3xl px-4 py-20 sm:px-6 md:py-28">
        <Reveal>
          <h2 className="font-display text-3xl font-800 tracking-tight text-blue-950 sm:text-4xl">Who We Are</h2>
        </Reveal>
        <Reveal delay={120}>
          <div className="mt-6 space-y-4 text-lg leading-relaxed text-charcoal/80">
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
        </Reveal>
      </section>
      <section className="bg-blue-950 text-white">
        <div className="mx-auto max-w-4xl px-4 py-24 text-center sm:px-6 md:py-32">
          <Reveal>
            <p className="font-display text-xs font-700 uppercase tracking-[0.35em] text-orange sm:text-sm">Our Approach</p>
          </Reveal>
          <Reveal delay={120}>
            <p className="mt-6 font-display text-4xl font-800 leading-[1.08] tracking-tight sm:text-6xl">
              One Partner.<br />One System.<br />Simplified Fleet Operations.
            </p>
          </Reveal>
          <Reveal delay={240}>
            <p className="mx-auto mt-7 max-w-xl text-lg text-white/80">
              Everything we do is built around improving operational efficiency
              while reducing management burden.
            </p>
            <Link href="/contact" className="mt-10 inline-block bg-orange px-9 py-4 font-display text-sm font-700 uppercase tracking-[0.2em] text-white transition hover:bg-orange-600">
              Schedule a Conversation
            </Link>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
