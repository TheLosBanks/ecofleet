import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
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
        title="One System. Multiple Solutions."
        subtitle="Fleet operations are rarely solved by one service alone. The EcoFleet System™ integrates washing, maintenance, operational support, reporting, and strategic guidance into one coordinated framework."
      />
      <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6">
        {SYSTEM.map((s, i) => (
          <section key={s.key} id={s.key.toLowerCase()} className={`scroll-mt-24 ${i > 0 ? "mt-12 border-t border-charcoal/10 pt-12" : ""}`}>
            <div className="flex items-baseline gap-4">
              <h2 className="font-display text-3xl font-800 text-blue">{s.key}</h2>
              <span className="text-sm font-semibold text-orange">0{i + 1}</span>
            </div>
            <p className="mt-3 text-lg text-charcoal/80">{s.focus}</p>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
              {s.services.map((x) => (
                <li key={x} className="flex items-center gap-3 rounded-lg border border-charcoal/10 bg-white px-4 py-3 text-sm font-semibold text-charcoal shadow-sm">
                  <span className="h-2 w-2 flex-none rounded-full bg-orange" />{x}
                </li>
              ))}
            </ul>
            <p className="mt-4 text-sm font-semibold text-blue">Outcome: {s.outcome}</p>
          </section>
        ))}

        <section className="mt-14 rounded-2xl bg-gray p-8">
          <h2 className="font-display text-2xl font-800 text-blue">The Benefits</h2>
          <ul className="mt-5 flex flex-wrap gap-3">
            {BENEFITS.map((b) => (
              <li key={b} className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-charcoal shadow-sm">{b}</li>
            ))}
          </ul>
          <Link href="/contact" className="mt-7 inline-block rounded-md bg-orange px-6 py-3.5 font-bold text-white transition hover:bg-orange-600">
            Schedule a Conversation
          </Link>
        </section>
      </div>
    </main>
  );
}
