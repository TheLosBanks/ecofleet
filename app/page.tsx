import Link from "next/link";
import { BRAND, SYSTEM, WHY, METRICS, INDUSTRIES } from "@/lib/brand";

const IMG = {
  hero: "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=1920&q=80",
  data: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=1100&q=80",
  ops: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=1100&q=80",
};

export default function Home() {
  return (
    <main>
      {/* HERO */}
      <section className="relative isolate overflow-hidden bg-blue-950 text-white">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={IMG.hero} alt="" aria-hidden="true" className="absolute inset-0 -z-10 h-full w-full object-cover" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-blue-950/95 via-blue-950/85 to-blue-950/45" />
        <div className="mx-auto max-w-6xl px-4 py-24 sm:px-6 md:py-32">
          <div className="max-w-2xl">
            <p className="font-display text-sm font-700 uppercase tracking-[0.2em] text-orange">
              {BRAND.position}
            </p>
            <h1 className="mt-5 font-display text-5xl font-800 leading-[1.02] tracking-tight sm:text-7xl">
              Fleet Operations, Simplified.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/85">
              Integrated, data-driven fleet operations solutions designed to help
              organizations simplify, manage, and optimize complex fleet
              operations — through strategic partnership, embedded support, and
              technology-enabled visibility.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link href="/contact" className="rounded-md bg-orange px-7 py-4 text-center text-lg font-bold text-white transition hover:bg-orange-600">
                Let&apos;s Talk
              </Link>
              <Link href="/solutions" className="rounded-md border-2 border-white/35 px-7 py-4 text-center text-lg font-bold text-white backdrop-blur transition hover:bg-white/10">
                Explore Solutions
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="mx-auto max-w-4xl px-4 py-20 text-center sm:px-6 md:py-24">
        <h2 className="font-display text-4xl font-800 tracking-tight text-blue sm:text-5xl">
          Built Inside Fleet Operations.
        </h2>
        <p className="mx-auto mt-6 max-w-3xl text-lg leading-relaxed text-charcoal/75">
          Most organizations manage fleet operations through multiple vendors,
          disconnected processes, and inconsistent service delivery. The result
          is downtime, limited accountability, fragmented reporting, and
          increased management burden.
        </p>
        <p className="mx-auto mt-4 max-w-3xl text-lg leading-relaxed text-charcoal/75">
          EcoFleet was built to simplify that model — through integrated
          operational support, embedded expertise, and scalable service delivery
          that improves fleet performance while reducing complexity.
        </p>
      </section>

      {/* THE ECOFLEET SYSTEM */}
      <section className="bg-blue-950 text-white">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 md:py-28">
          <div className="max-w-2xl">
            <p className="font-display text-sm font-700 uppercase tracking-[0.2em] text-orange">The EcoFleet System™</p>
            <h2 className="mt-3 font-display text-4xl font-800 tracking-tight sm:text-5xl">One Partner. One System.</h2>
            <p className="mt-4 text-lg leading-relaxed text-white/80">
              A unified operational framework designed to improve accountability,
              visibility, efficiency, and fleet performance.
            </p>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {SYSTEM.map((s) => (
              <div key={s.key} className="rounded-xl border border-white/10 bg-white/[0.04] p-7">
                <h3 className="font-display text-2xl font-700 text-orange">{s.key}</h3>
                <p className="mt-2 text-sm text-white/70">{s.focus}</p>
                <ul className="mt-5 space-y-2 border-t border-white/10 pt-5 text-sm text-white/85">
                  {s.services.map((x) => (
                    <li key={x} className="flex items-center gap-2.5">
                      <span className="h-1.5 w-1.5 flex-none rounded-full bg-orange" />{x}
                    </li>
                  ))}
                </ul>
                <p className="mt-5 text-sm font-semibold text-white">{s.outcome}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* OPERATIONAL INTELLIGENCE */}
      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6 md:py-28">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div className="relative order-2 lg:order-1">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={IMG.data} alt="Operational planning and data" className="aspect-[4/3] w-full rounded-2xl object-cover shadow-lg" />
          </div>
          <div className="order-1 lg:order-2">
            <p className="font-display text-sm font-700 uppercase tracking-[0.2em] text-orange">Operational Intelligence</p>
            <h2 className="mt-3 font-display text-4xl font-800 tracking-tight text-blue sm:text-5xl">
              Data That Drives Better Decisions.
            </h2>
            <p className="mt-5 leading-relaxed text-charcoal/75">
              EcoFleet helps transform operational data into action. Through
              reporting, performance tracking, and operational visibility, clients
              gain the insights needed to improve uptime, reduce costs, identify
              trends, and make smarter fleet decisions.
            </p>
            <ul className="mt-7 grid grid-cols-2 gap-3">
              {METRICS.map((m) => (
                <li key={m} className="rounded-lg border border-charcoal/10 bg-gray px-4 py-3 text-sm font-semibold text-blue">
                  {m}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* WHY ECOFLEET */}
      <section className="bg-gray">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 md:py-28">
          <h2 className="font-display text-4xl font-800 tracking-tight text-blue sm:text-5xl">
            Why Organizations Choose EcoFleet
          </h2>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {WHY.map((w) => (
              <div key={w.title} className="rounded-xl border-t-4 border-orange bg-white p-6 shadow-sm">
                <h3 className="font-display text-lg font-700 text-charcoal">{w.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-charcoal/70">{w.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* INDUSTRIES */}
      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6 md:py-28">
        <p className="font-display text-sm font-700 uppercase tracking-[0.2em] text-orange">Industries</p>
        <h2 className="mt-3 font-display text-4xl font-800 tracking-tight text-blue sm:text-5xl">
          Supporting Mission-Critical Operations
        </h2>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {INDUSTRIES.map((i) => (
            <Link key={i.name} href="/industries" className="group rounded-xl border border-charcoal/10 p-6 transition hover:border-blue hover:shadow-md">
              <h3 className="font-display text-lg font-700 text-blue">{i.name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-charcoal/70">{i.body}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="relative isolate overflow-hidden bg-blue text-white">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={IMG.ops} alt="" aria-hidden="true" className="absolute inset-0 -z-10 h-full w-full object-cover" />
        <div className="absolute inset-0 -z-10 bg-blue/90" />
        <div className="mx-auto max-w-4xl px-4 py-24 text-center sm:px-6">
          <h2 className="font-display text-4xl font-800 tracking-tight sm:text-6xl">
            Let&apos;s Simplify Fleet Operations.
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-white/85">
            Whether you&apos;re solving a specific operational challenge or looking
            for a more integrated approach, EcoFleet can evaluate your operation
            and build a scalable support model around your goals.
          </p>
          <Link href="/contact" className="mt-9 inline-block rounded-md bg-orange px-8 py-4 text-lg font-bold text-white transition hover:bg-orange-600">
            Schedule a Conversation
          </Link>
        </div>
      </section>
    </main>
  );
}
