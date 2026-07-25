import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import { SYSTEM } from "@/lib/brand";

export const metadata: Metadata = {
  title: "Solutions",
  description: "The EcoFleet System™ integrates washing, maintenance, operational support, reporting, and strategic guidance into one coordinated framework.",
};

const BENEFITS = [
  "Reduced Vendor Complexity",
  "Improved Accountability",
  "Greater Visibility",
  "Increased Uptime",
  "Better Operational Performance",
];

export default function SolutionsPage() {
  return (
    <main>
      <PageHero
        eyebrow="Solutions"
        title="Fleet Operations That Simply Work."
        subtitle="Your team shouldn't spend every day coordinating vendors, chasing repairs, or wondering what's happening across the fleet. EcoFleet becomes an extension of your operation, bringing maintenance, fueling, washing, warranty support, consulting, and operational intelligence together so your team can focus on running the business instead of managing the process."
      />
      <div className="mx-auto max-w-4xl px-4 pt-16 sm:px-6 md:pt-20">
        <Reveal>
          <div className="relative border border-charcoal/10 shadow-[0_30px_60px_-30px_rgba(14,38,71,0.35)]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/img/dispatch.jpg" alt="EcoFleet airport shuttle fleet operations" className="block h-auto w-full object-cover" />
          </div>
        </Reveal>
      </div>
      <div className="mx-auto max-w-4xl px-4 py-20 sm:px-6 md:py-28">
        {SYSTEM.map((s, i) => (
          <Reveal key={s.key}>
            <section id={s.key.toLowerCase()} className={`scroll-mt-24 ${i > 0 ? "mt-14 border-t border-charcoal/10 pt-14" : ""}`}>
              <div className="flex items-baseline gap-4">
                <h2 className="font-display text-3xl font-800 tracking-tight text-blue-950 sm:text-4xl">{s.key}</h2>
                <span className="font-display text-sm font-700 text-orange">0{i + 1}</span>
              </div>
              <p className="mt-3 text-lg text-charcoal/80">{s.focus}</p>
              <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                {s.services.map((x) => (
                  <li key={x} className="flex items-center gap-3 border border-charcoal/10 bg-white px-4 py-3.5 text-sm font-semibold text-charcoal">
                    <span className="h-1 w-4 flex-none bg-orange/70" aria-hidden="true" />{x}
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-sm font-semibold text-blue">Outcome: {s.outcome}</p>
            </section>
          </Reveal>
        ))}

        <Reveal>
          <section className="mt-16 bg-gray p-10">
            <h2 className="font-display text-2xl font-800 tracking-tight text-blue-950 sm:text-3xl">The Benefits</h2>
            <ul className="mt-6 flex flex-wrap gap-3">
              {BENEFITS.map((b) => (
                <li key={b} className="border border-charcoal/10 bg-white px-4 py-2.5 text-sm font-semibold text-charcoal">{b}</li>
              ))}
            </ul>
            <Link href="/contact" className="mt-8 inline-block bg-orange px-9 py-4 font-display text-sm font-700 uppercase tracking-[0.2em] text-white transition hover:bg-orange-600">
              Schedule a Conversation
            </Link>
          </section>
        </Reveal>
      </div>
    </main>
  );
}
