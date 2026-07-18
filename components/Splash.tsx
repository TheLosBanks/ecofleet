"use client";

import { useEffect, useState } from "react";
import Logo from "./Logo";

/**
 * R3 splash (Kristin): keep the gate, but stop stacking the logo directly on
 * the headline. Split layout: brand column left with generous spacing, fleet
 * photo right with the subject fully visible, CTA reads "Let's Go".
 */
export default function Splash() {
  // null = undecided (avoids a flash while sessionStorage is read)
  const [show, setShow] = useState<boolean | null>(null);
  const [leaving, setLeaving] = useState(false);
  // Tiny pointer parallax on the art panel (premium, restrained).
  const [par, setPar] = useState({ x: 0, y: 0 });

  useEffect(() => {
    try {
      setShow(sessionStorage.getItem("ef_splash_seen") !== "1");
    } catch {
      setShow(false);
    }
  }, []);

  function enter() {
    try {
      sessionStorage.setItem("ef_splash_seen", "1");
    } catch {
      /* private mode */
    }
    setLeaving(true);
    setTimeout(() => setShow(false), 900);
  }

  if (!show) return null;

  return (
    <div
      className="fixed inset-0 z-[100] overflow-hidden bg-blue-950 text-white"
      style={{
        opacity: leaving ? 0 : 1,
        transition: "opacity 0.9s ease",
      }}
    >
      {/* Subtle animated dot pattern */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-[0.35]"
        style={{
          backgroundImage: "radial-gradient(rgba(255,255,255,0.14) 1px, transparent 1px)",
          backgroundSize: "34px 34px",
          animation: "ef-drift 60s linear infinite",
        }}
      />
      {/* Soft radial glow */}
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{ background: "radial-gradient(ellipse 55% 45% at 32% 46%, rgba(31,76,143,0.55) 0%, transparent 70%)" }}
      />
      {/* Fine grain over the navy field */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='140' height='140'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.6'/%3E%3C/svg%3E\")",
        }}
      />

      <div className="relative mx-auto flex h-full max-w-7xl items-center px-6 sm:px-10">
        <div className="grid w-full items-center gap-12 lg:grid-cols-[1.05fr_1fr]">
          {/* Brand column */}
          <div className="text-center lg:text-left">
            <div className="flex justify-center lg:justify-start">
              <Logo light className="h-12 sm:h-14" />
            </div>
            <p className="mt-12 font-display text-xs font-700 uppercase tracking-[0.35em] text-orange sm:text-sm">
              Fleet Operations Partner
            </p>
            <h1 className="mt-5 font-display text-5xl font-800 leading-[1.04] tracking-tight sm:text-6xl xl:text-7xl">
              Fleet Operations,
              <br />
              Simplified.
            </h1>
            <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-white/75 sm:text-lg lg:mx-0">
              Fleet operations shouldn&apos;t require managing a dozen vendors.
              EcoFleet brings maintenance, fueling, washing, operational support,
              and fleet intelligence together under one trusted partner.
            </p>
            <button
              onClick={enter}
              className="group mt-10 inline-flex items-center gap-3 bg-orange px-10 py-4 font-display text-sm font-700 uppercase tracking-[0.25em] transition hover:bg-orange-600"
            >
              Let&apos;s Go
              <span aria-hidden="true" className="transition-transform group-hover:translate-x-1.5">&rarr;</span>
            </button>
          </div>

          {/* Art panel (Hermes spec): one hero vehicle at dusk, thin warm-gray
              border, slight bleed outside the column, navy-graded, telemetry
              layer, orange accent overlapping the edge, slow parallax + hover
              scale. */}
          <div
            className="group hidden lg:block lg:-my-8 lg:-mr-10 xl:-mr-16"
            onMouseMove={(e) => {
              const r = e.currentTarget.getBoundingClientRect();
              setPar({
                x: ((e.clientX - r.left) / r.width - 0.5) * 6,
                y: ((e.clientY - r.top) / r.height - 0.5) * 5,
              });
            }}
            onMouseLeave={() => setPar({ x: 0, y: 0 })}
          >
            <div
              className="relative"
              style={{
                transform: `translate3d(${par.x}px, ${par.y}px, 0)`,
                transition: "transform 0.6s ease-out",
              }}
            >
              {/* Orange brand accent overlapping the image edge */}
              <div aria-hidden="true" className="absolute -left-7 top-14 z-10 h-[3px] w-28 bg-orange" />

              {/* Hairline edges only where the image stays hard (top/right);
                  left/bottom melt into the navy via the mask below. */}
              <div aria-hidden="true" className="absolute inset-x-6 top-0 z-10 h-px bg-[#d8d2c6]/25" />
              <div aria-hidden="true" className="absolute inset-y-6 right-0 z-10 w-px bg-[#d8d2c6]/25" />

              <div
                className="relative overflow-hidden"
                style={{
                  // Soft fade into the navy on the LEFT and BOTTOM only.
                  WebkitMaskImage:
                    "linear-gradient(to right, transparent 0%, black 16%), linear-gradient(to top, transparent 0%, black 16%)",
                  WebkitMaskComposite: "source-in",
                  maskImage:
                    "linear-gradient(to right, transparent 0%, black 16%), linear-gradient(to top, transparent 0%, black 16%)",
                  maskComposite: "intersect",
                }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/img/hero-dusk-close.png"
                  alt="EcoFleet vehicle at a fleet facility at dusk"
                  className="block h-auto w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                  style={{ filter: "saturate(0.85) contrast(1.04)" }}
                />
                {/* Navy shadow grade */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 mix-blend-multiply"
                  style={{
                    background:
                      "linear-gradient(to top, rgba(14,38,71,0.5) 0%, rgba(14,38,71,0.12) 45%, transparent 70%)",
                  }}
                />
                {/* Telemetry: a single quiet signal */}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 100 100"
                  preserveAspectRatio="none"
                  className="pointer-events-none absolute inset-0 h-full w-full opacity-35"
                >
                  <path
                    d="M50 62 C 64 55, 78 46, 92 36"
                    fill="none"
                    stroke="rgba(245,130,69,0.5)"
                    strokeWidth="0.35"
                    strokeDasharray="2 1.8"
                  />
                  <circle cx="50" cy="62" r="0.95" fill="rgba(245,130,69,0.85)" />
                  <circle cx="50" cy="62" r="2.3" fill="none" stroke="rgba(245,130,69,0.3)" strokeWidth="0.26" />
                </svg>
                {/* Glass reflection + fine noise */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(115deg, rgba(255,255,255,0.09) 0%, rgba(255,255,255,0.02) 26%, transparent 44%)",
                  }}
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 opacity-[0.05]"
                  style={{
                    backgroundImage:
                      "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='140' height='140'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.6'/%3E%3C/svg%3E\")",
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
