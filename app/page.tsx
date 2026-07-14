import Link from "next/link";
import { BRAND, SYSTEM, INDUSTRIES } from "@/lib/brand";
import Splash from "@/components/Splash";
import Reveal from "@/components/Reveal";

const IMG = {
  hero: "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=1920&q=80",
};

// R2 outcome-first lines for the System cards (lead with outcomes, then services).
const SYSTEM_OUTCOMES: Record<string, string> = {
  CLEAN: "Improve appearance and readiness.",
  MAINTAIN: "Increase reliability, uptime, and lifecycle performance.",
  SUPPORT: "Deliver coordination, reporting, operational visibility, and scalable support.",
};

const SYSTEM_ICONS: Record<string, React.ReactNode> = {
  CLEAN: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className="h-8 w-8">
      <path d="M12 3.5c3.5 4.2 5.5 7.2 5.5 10a5.5 5.5 0 0 1-11 0c0-2.8 2-5.8 5.5-10z" />
    </svg>
  ),
  MAINTAIN: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className="h-8 w-8">
      <path d="M14.5 6.5a4.5 4.5 0 0 0-6 6L3 18l3 3 5.5-5.5a4.5 4.5 0 0 0 6-6L14 13l-3-3 3.5-3.5z" />
    </svg>
  ),
  SUPPORT: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className="h-8 w-8">
      <path d="M4 19V10a8 8 0 0 1 16 0v9" />
      <rect x="2.5" y="14" width="5" height="6" rx="1.5" />
      <rect x="16.5" y="14" width="5" height="6" rx="1.5" />
    </svg>
  ),
};

// KPI dashboard visual for Operational Intelligence (R2: dashboard graphics,
// KPI cards, and reporting visuals rather than photography).
const KPIS = [
  { label: "Fleet Readiness", value: "98.2%", trend: "+1.4%", bars: [62, 70, 66, 74, 80, 78, 88] },
  { label: "Uptime Performance", value: "96.7%", trend: "+2.1%", bars: [58, 64, 61, 70, 72, 79, 84] },
  { label: "Service Completion", value: "99.1%", trend: "+0.6%", bars: [70, 74, 78, 76, 82, 86, 90] },
  { label: "Downtime Trend", value: "-23%", trend: "90 days", bars: [88, 80, 74, 70, 62, 55, 48] },
];

export default function Home() {
  return (
    <main>
      <Splash />

      {/* HERO */}
      <section className="relative isolate overflow-hidden bg-blue-950 text-white">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={IMG.hero} alt="" aria-hidden="true" className="absolute inset-0 -z-10 h-full w-full object-cover" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-blue-950/95 via-blue-950/85 to-blue-950/40" />
        <div className="mx-auto max-w-7xl px-4 py-28 sm:px-6 md:py-44">
          <div className="max-w-3xl">
            <Reveal>
              <p className="font-display text-xs font-700 uppercase tracking-[0.35em] text-orange sm:text-sm">
                {BRAND.position}
              </p>
            </Reveal>
            <Reveal delay={150}>
              <h1 className="mt-6 font-display text-6xl font-800 leading-[0.98] tracking-tight sm:text-8xl">
                Fleet Operations,
                <br />
                Simplified.
              </h1>
            </Reveal>
            <Reveal delay={300}>
              <p className="mt-8 max-w-xl text-lg leading-relaxed text-white/85 sm:text-xl">
                Managing a fleet shouldn&apos;t require managing multiple vendors.
              </p>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-white/70 sm:text-lg">
                EcoFleet is a Fleet Operations Partner that helps organizations
                simplify, manage, and optimize complex fleet operations through one
                integrated operational system. We become an extension of your team,
                improving visibility, accountability, and fleet performance across
                every location.
              </p>
            </Reveal>
            <Reveal delay={450}>
              <div className="mt-11 flex flex-col gap-3 sm:flex-row">
                <Link href="/contact" className="bg-orange px-8 py-4 text-center font-display text-sm font-700 uppercase tracking-[0.18em] text-white transition hover:bg-orange-600">
                  Schedule a Conversation
                </Link>
                <Link href="/solutions" className="border border-white/35 px-8 py-4 text-center font-display text-sm font-700 uppercase tracking-[0.18em] text-white backdrop-blur transition hover:bg-white/10">
                  Explore the EcoFleet System&trade;
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* OPERATIONS ARE COMPLEX */}
      <section className="mx-auto max-w-6xl px-4 py-24 sm:px-6 md:py-36">
        <div className="grid items-center gap-14 lg:grid-cols-[1.15fr_1fr]">
          <div>
            <Reveal>
              <h2 className="font-display text-4xl font-800 leading-[1.05] tracking-tight text-blue-950 sm:text-6xl">
                Operations Are Complex. Managing Them Shouldn&apos;t Be.
              </h2>
            </Reveal>
            <Reveal delay={150}>
              <p className="mt-8 max-w-xl text-lg leading-relaxed text-charcoal/75">
                Most organizations rely on separate vendors for washing,
                maintenance, fueling, staffing, reporting, and operational support.
                The result is fragmented communication, inconsistent
                accountability, and limited visibility.
              </p>
              <p className="mt-4 max-w-xl text-lg leading-relaxed text-charcoal/75">
                EcoFleet brings these critical functions together through one
                coordinated operational system, giving leadership one partner, one
                point of accountability, and one clearer picture of fleet
                performance.
              </p>
              <Link href="/solutions" className="mt-9 inline-flex items-center gap-2 font-display text-sm font-700 uppercase tracking-[0.18em] text-blue transition hover:text-orange">
                Learn About the EcoFleet System&trade; <span aria-hidden="true">&rarr;</span>
              </Link>
            </Reveal>
          </div>

          {/* Many vendors converging into one system (minimal diagram) */}
          <Reveal delay={250}>
            <div className="relative border border-charcoal/10 bg-gray/50 p-10">
              <div className="grid grid-cols-3 gap-3">
                {["Washing", "Maintenance", "Fueling", "Staffing", "Reporting", "Support"].map((v) => (
                  <div key={v} className="border border-charcoal/15 bg-white px-2 py-3 text-center text-xs font-semibold text-charcoal/55">
                    {v}
                  </div>
                ))}
              </div>
              <div className="mx-auto my-5 h-10 w-px bg-charcoal/25" aria-hidden="true" />
              <div className="border-2 border-blue bg-blue-950 px-6 py-5 text-center">
                <p className="font-display text-xs font-700 uppercase tracking-[0.3em] text-orange">One System</p>
                <p className="mt-1 font-display text-xl font-800 text-white">EcoFleet</p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* THE ECOFLEET SYSTEM */}
      <section className="bg-blue-950 text-white">
        <div className="mx-auto max-w-7xl px-4 py-24 sm:px-6 md:py-36">
          <Reveal>
            <p className="font-display text-xs font-700 uppercase tracking-[0.35em] text-orange sm:text-sm">The EcoFleet System&trade;</p>
            <h2 className="mt-4 font-display text-5xl font-800 tracking-tight sm:text-7xl">One Partner. One System.</h2>
          </Reveal>
          <div className="mt-16 grid gap-px bg-white/10 md:grid-cols-3">
            {SYSTEM.map((s, i) => (
              <Reveal key={s.key} delay={i * 150} className="h-full">
                <div className="group h-full bg-blue-950 p-10 transition-colors duration-500 hover:bg-[#132f56]">
                  <div className="text-orange">{SYSTEM_ICONS[s.key]}</div>
                  <h3 className="mt-6 font-display text-3xl font-800 tracking-tight">{s.key}</h3>
                  <p className="mt-3 text-lg leading-relaxed text-white/85 md:min-h-[5.5rem]">{SYSTEM_OUTCOMES[s.key]}</p>
                  <ul className="mt-7 space-y-2 border-t border-white/10 pt-6 text-sm text-white/60">
                    {s.services.map((x) => (
                      <li key={x} className="flex items-center gap-2.5">
                        <span className="h-1 w-4 flex-none bg-orange/70" aria-hidden="true" />{x}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* OPERATIONAL INTELLIGENCE */}
      <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6 md:py-36">
        <div className="grid items-center gap-14 lg:grid-cols-2">
          <div>
            <Reveal>
              <p className="font-display text-xs font-700 uppercase tracking-[0.35em] text-orange sm:text-sm">Operational Intelligence</p>
              <h2 className="mt-4 font-display text-4xl font-800 leading-[1.05] tracking-tight text-blue-950 sm:text-6xl">
                Data That Drives Better Decisions.
              </h2>
            </Reveal>
            <Reveal delay={150}>
              <p className="mt-7 max-w-xl text-lg leading-relaxed text-charcoal/75">
                Operations improve when decisions are backed by meaningful data.
                EcoFleet provides reporting and operational visibility that help
                leaders monitor readiness, improve accountability, identify
                trends, and make smarter decisions across every fleet location.
              </p>
            </Reveal>
          </div>

          {/* KPI dashboard visual */}
          <Reveal delay={250}>
            <div className="border border-charcoal/10 bg-white p-6 shadow-[0_30px_60px_-30px_rgba(14,38,71,0.35)]">
              <div className="flex items-center justify-between border-b border-charcoal/10 pb-4">
                <p className="font-display text-xs font-700 uppercase tracking-[0.25em] text-charcoal/50">Fleet Performance</p>
                <p className="text-xs font-semibold text-charcoal/40">Last 90 days</p>
              </div>
              <div className="mt-5 grid grid-cols-2 gap-4">
                {KPIS.map((k) => (
                  <div key={k.label} className="border border-charcoal/10 bg-gray/40 p-4">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-charcoal/50">{k.label}</p>
                    <div className="mt-1 flex items-baseline gap-2">
                      <p className="font-display text-2xl font-800 text-blue-950">{k.value}</p>
                      <p className="text-[11px] font-bold text-blue">{k.trend}</p>
                    </div>
                    <div className="mt-3 flex h-9 items-end gap-1" aria-hidden="true">
                      {k.bars.map((h, i) => (
                        <div key={i} className={i === k.bars.length - 1 ? "w-full bg-orange" : "w-full bg-blue/25"} style={{ height: `${h}%` }} />
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* WHY ECOFLEET */}
      <section className="bg-gray">
        <div className="mx-auto max-w-7xl px-4 py-24 sm:px-6 md:py-36">
          <Reveal>
            <h2 className="font-display text-4xl font-800 tracking-tight text-blue-950 sm:text-6xl">
              Why Organizations Choose EcoFleet
            </h2>
          </Reveal>
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              "Integrated operations instead of fragmented vendors.",
              "Embedded teams that operate as an extension of yours.",
              "Built for multi-site organizations.",
              "Technology and reporting that improve operational visibility.",
            ].map((line, i) => (
              <Reveal key={line} delay={i * 120} className="h-full">
                <div className="h-full border-t-2 border-orange bg-white p-8 transition-shadow duration-500 hover:shadow-[0_24px_50px_-24px_rgba(14,38,71,0.35)]">
                  <p className="font-display text-4xl font-800 text-blue/15">{String(i + 1).padStart(2, "0")}</p>
                  <p className="mt-4 font-display text-lg font-700 leading-snug text-charcoal">{line}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* INDUSTRIES */}
      <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6 md:py-36">
        <Reveal>
          <p className="font-display text-xs font-700 uppercase tracking-[0.35em] text-orange sm:text-sm">Industries</p>
          <h2 className="mt-4 font-display text-4xl font-800 tracking-tight text-blue-950 sm:text-6xl">
            Supporting Mission-Critical Operations
          </h2>
        </Reveal>
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {INDUSTRIES.map((ind, i) => (
            <Reveal key={ind.name} delay={i * 100} className="h-full">
              <Link href="/industries" className="group block h-full border border-charcoal/10 p-8 transition hover:border-blue">
                <h3 className="font-display text-xl font-700 text-blue-950 transition group-hover:text-blue">{ind.name}</h3>
                <p className="mt-3 text-sm leading-relaxed text-charcoal/70">{ind.body}</p>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* CLOSING CTA */}
      <section className="bg-blue-950 text-white">
        <div className="mx-auto max-w-5xl px-4 py-28 text-center sm:px-6 md:py-36">
          <Reveal>
            <h2 className="font-display text-5xl font-800 tracking-tight sm:text-7xl">
              Let&apos;s Simplify Fleet Operations.
            </h2>
          </Reveal>
          <Reveal delay={150}>
            <p className="mx-auto mt-7 max-w-2xl text-lg leading-relaxed text-white/80">
              Whether you&apos;re looking to improve fleet performance, reduce
              operational complexity, or create greater visibility across your
              operation, EcoFleet is ready to help.
            </p>
            <Link href="/contact" className="mt-11 inline-block bg-orange px-10 py-5 font-display text-sm font-700 uppercase tracking-[0.2em] text-white transition hover:bg-orange-600">
              Schedule a Conversation
            </Link>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
