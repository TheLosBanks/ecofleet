import Link from "next/link";
import { BRAND, SYSTEM, INDUSTRIES } from "@/lib/brand";
import Splash from "@/components/Splash";
import Reveal from "@/components/Reveal";
import { Icon } from "@/components/Icons";

// R3 (Kristin): icon-led capability list replaces the six gray boxes.
const CAPABILITIES = [
  { icon: "eye", label: "Fleet Visibility" },
  { icon: "gauge", label: "Uptime Tracking" },
  { icon: "wrench", label: "Preventive Maintenance" },
  { icon: "handshake", label: "Vendor Coordination" },
  { icon: "cycle", label: "Lifecycle Insights" },
  { icon: "report", label: "Operational Reporting" },
];

// R3: benefits as a visual checklist.
const BENEFITS = [
  "Less administration",
  "Better visibility",
  "Higher uptime",
  "Faster response",
  "Lower lifecycle costs",
  "One accountable partner",
];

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

export default function Home() {
  return (
    <main>
      <Splash />

      {/* HERO */}
      <section className="relative isolate overflow-hidden bg-blue-950 text-white">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/img/hero-fleet.png" alt="" aria-hidden="true" className="absolute inset-0 -z-10 h-full w-full object-cover" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-blue-950/95 via-blue-950/85 to-blue-950/35" />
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
                Fleet operations shouldn&apos;t require managing a dozen vendors.
                EcoFleet brings maintenance, fueling, washing, operational
                support, and fleet intelligence together under one trusted
                partner.
              </p>
            </Reveal>
            <Reveal delay={450}>
              <div className="mt-11 flex flex-col gap-3 sm:flex-row">
                <Link href="/contact" className="bg-orange px-8 py-4 text-center font-display text-sm font-700 uppercase tracking-[0.18em] text-white transition hover:bg-orange-600">
                  Let&apos;s Go
                </Link>
                <Link href="/solutions" className="border border-white/35 px-8 py-4 text-center font-display text-sm font-700 uppercase tracking-[0.18em] text-white backdrop-blur transition hover:bg-white/10">
                  Explore the EcoFleet System&trade;
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ONE PARTNER. ONE SYSTEM. */}
      <section className="mx-auto max-w-6xl px-4 py-24 sm:px-6 md:py-36">
        <div className="grid items-center gap-14 lg:grid-cols-[1.1fr_1fr]">
          <div>
            <Reveal>
              <h2 className="font-display text-4xl font-800 leading-[1.05] tracking-tight text-blue-950 sm:text-6xl">
                One Partner. One System.
              </h2>
            </Reveal>
            <Reveal delay={150}>
              <p className="mt-8 max-w-xl text-lg leading-relaxed text-charcoal/75">
                Stop coordinating multiple vendors. EcoFleet simplifies fleet
                operations through one integrated partner, giving your team more
                visibility, less administration, and better performance.
              </p>
              <Link href="/solutions" className="mt-9 inline-flex items-center gap-2 font-display text-sm font-700 uppercase tracking-[0.18em] text-blue transition hover:text-orange">
                Learn About the EcoFleet System&trade; <span aria-hidden="true">&rarr;</span>
              </Link>
            </Reveal>
          </div>

          {/* Icon-led capability list (replaces the six gray boxes) */}
          <Reveal delay={250}>
            <ul className="grid gap-3 sm:grid-cols-2">
              {CAPABILITIES.map((c) => (
                <li key={c.label} className="flex items-center gap-4 border border-charcoal/10 bg-white px-5 py-4 transition hover:border-blue">
                  <span className="flex h-10 w-10 flex-none items-center justify-center bg-blue/8 text-blue">
                    <Icon name={c.icon} className="h-5.5 w-5.5" />
                  </span>
                  <span className="font-display text-sm font-700 text-charcoal">{c.label}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* THE ECOFLEET SYSTEM */}
      <section className="bg-blue-950 text-white">
        <div className="mx-auto max-w-7xl px-4 py-24 sm:px-6 md:py-36">
          <Reveal>
            <p className="font-display text-xs font-700 uppercase tracking-[0.35em] text-orange sm:text-sm">The EcoFleet System&trade;</p>
            <h2 className="mt-4 font-display text-5xl font-800 tracking-tight sm:text-7xl">Clean. Maintain. Support.</h2>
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

      {/* OPERATIONAL INTELLIGENCE (image left / text right for rhythm) */}
      <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6 md:py-36">
        <div className="grid items-center gap-14 lg:grid-cols-2">
          <Reveal className="order-2 lg:order-1">
            <div className="relative border border-charcoal/10 shadow-[0_30px_60px_-30px_rgba(14,38,71,0.35)]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/img/ops-intel.png" alt="Fleet manager reviewing operational dashboards" className="block h-auto w-full object-cover" />
            </div>
          </Reveal>
          <div className="order-1 lg:order-2">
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
        </div>
      </section>

      {/* BENEFITS CHECKLIST (R4: calm light content left, cinematic image right) */}
      <section className="bg-gray">
        <div className="mx-auto max-w-7xl px-4 py-24 sm:px-6 md:py-36">
          <div className="grid items-center gap-14 lg:grid-cols-[1.05fr_1fr]">
            <div>
              <Reveal>
                <p className="font-display text-xs font-700 uppercase tracking-[0.35em] text-orange sm:text-sm">
                  Operational Advantage
                </p>
                <h2 className="mt-4 font-display text-4xl font-800 tracking-tight text-blue-950 sm:text-6xl">
                  Why Organizations Choose EcoFleet
                </h2>
              </Reveal>
              <Reveal delay={150}>
                {/* Minimal structured checklist: hairlines, light navy tint, small checks */}
                <ul className="mt-12 divide-y divide-charcoal/10 border-y border-charcoal/10">
                  {BENEFITS.map((b) => (
                    <li key={b} className="flex items-center gap-4 bg-blue/[0.025] px-4 py-5">
                      <span className="flex h-6 w-6 flex-none items-center justify-center text-orange">
                        <Icon name="check" className="h-4 w-4" />
                      </span>
                      <span className="font-display text-base font-700 text-charcoal">{b}</span>
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>
            <Reveal delay={250}>
              {/* Cinematic treatment: navy grade, tamed highlights, hard square
                  edges, thin orange edge detail where the photo meets the page. */}
              <div className="relative shadow-[0_40px_80px_-35px_rgba(14,38,71,0.5)]">
                <div aria-hidden="true" className="absolute inset-y-0 left-0 z-10 w-[2px] bg-orange" />
                <div className="relative overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/img/tech-tablet.png"
                    alt="EcoFleet technician coordinating service in the field"
                    className="block h-auto w-full object-cover"
                    style={{ filter: "saturate(0.82) contrast(1.03)" }}
                  />
                  {/* Navy color grade (~12%), heavier at the bright sky */}
                  <div aria-hidden="true" className="pointer-events-none absolute inset-0" style={{ background: "rgba(14,38,71,0.12)" }} />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 mix-blend-multiply"
                    style={{
                      background:
                        "linear-gradient(to bottom, rgba(14,38,71,0.38) 0%, rgba(14,38,71,0.08) 38%, transparent 60%)",
                    }}
                  />
                </div>
              </div>
            </Reveal>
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
                <span className="flex h-11 w-11 items-center justify-center bg-blue/8 text-blue transition group-hover:bg-blue group-hover:text-white">
                  <Icon name={ind.icon} className="h-6 w-6" />
                </span>
                <h3 className="mt-5 font-display text-xl font-700 text-blue-950 transition group-hover:text-blue">{ind.name}</h3>
                <p className="mt-3 text-sm leading-relaxed text-charcoal/70">{ind.body}</p>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* FEATURED RESOURCE */}
      <section className="bg-gray">
        <div className="mx-auto max-w-7xl px-4 py-24 sm:px-6 md:py-32">
          <Reveal>
            <p className="font-display text-xs font-700 uppercase tracking-[0.35em] text-orange sm:text-sm">From Our Resources</p>
          </Reveal>
          <Reveal delay={150}>
            <div className="mt-8 grid overflow-hidden border border-charcoal/10 bg-white lg:grid-cols-[1fr_1.15fr]">
              <div className="relative min-h-[260px]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/img/utility-vans.png" alt="" className="absolute inset-0 h-full w-full object-cover" />
              </div>
              <div className="p-9 sm:p-12">
                <p className="font-display text-xs font-700 uppercase tracking-[0.25em] text-blue">Operational Insights</p>
                <h3 className="mt-4 font-display text-2xl font-800 leading-snug tracking-tight text-blue-950 sm:text-3xl">
                  Five Signs Your Fleet Has Outgrown the Multi-Vendor Model
                </h3>
                <p className="mt-4 max-w-xl text-base leading-relaxed text-charcoal/70">
                  When admin hours climb and visibility drops, the problem usually
                  is not your team. It is the model. Here is how leading operators
                  recognize the tipping point and what they consolidate first.
                </p>
                <Link href="/resources" className="mt-7 inline-flex items-center gap-2 font-display text-sm font-700 uppercase tracking-[0.18em] text-blue transition hover:text-orange">
                  Read Article <span aria-hidden="true">&rarr;</span>
                </Link>
              </div>
            </div>
          </Reveal>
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
