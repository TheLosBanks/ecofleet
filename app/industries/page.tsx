import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import { Icon } from "@/components/Icons";
import { INDUSTRIES } from "@/lib/brand";

export const metadata: Metadata = {
  title: "Industries",
  description: "EcoFleet delivers scalable support models tailored to the operational realities of airports, municipal, healthcare, higher education, parking, and commercial real estate fleets.",
};

export default function IndustriesPage() {
  return (
    <main>
      <PageHero
        eyebrow="Industries"
        title="Operational Support Built for Complex Environments."
        subtitle="Every industry has unique transportation challenges. EcoFleet delivers scalable support models tailored to the operational realities of each environment."
      />
      <div className="mx-auto max-w-7xl px-4 pt-16 sm:px-6 md:pt-20">
        <Reveal>
          <div className="relative border border-charcoal/10 shadow-[0_30px_60px_-30px_rgba(14,38,71,0.35)]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            {/* Height-capped banner: bias the crop toward the lower 2/3 so the
                shuttle (wheels included) stays visible on wide screens — the
                sky absorbs the crop instead of the subject. */}
            <img src="/img/airport-shuttle.png" alt="Airport shuttle operations" className="block max-h-[480px] w-full object-cover object-[center_72%]" />
          </div>
        </Reveal>
      </div>
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 md:py-28">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {INDUSTRIES.map((ind, i) => (
            <Reveal key={ind.name} delay={i * 100} className="h-full">
              <div className="h-full border-t-2 border-blue bg-white p-8 transition-shadow duration-500 hover:shadow-[0_24px_50px_-24px_rgba(14,38,71,0.35)]">
                <span className="flex h-11 w-11 items-center justify-center bg-blue/8 text-blue">
                  <Icon name={ind.icon} className="h-6 w-6" />
                </span>
                <h2 className="mt-5 font-display text-xl font-700 text-blue-950">{ind.name}</h2>
                <p className="mt-3 text-sm leading-relaxed text-charcoal/70">{ind.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal>
          <div className="mt-14 bg-blue-950 px-8 py-14 text-center text-white">
            <h2 className="font-display text-2xl font-800 tracking-tight sm:text-3xl">Don&apos;t see your environment?</h2>
            <p className="mx-auto mt-4 max-w-xl text-lg text-white/80">
              EcoFleet builds scalable support models around the operational
              realities of any fleet. Let&apos;s talk about yours.
            </p>
            <Link href="/contact" className="mt-8 inline-block bg-orange px-9 py-4 font-display text-sm font-700 uppercase tracking-[0.2em] text-white transition hover:bg-orange-600">
              Schedule a Conversation
            </Link>
          </div>
        </Reveal>
      </div>
    </main>
  );
}
