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

          {/* Fleet photo, edges faded into the blue field (no hard box) */}
          <div className="hidden lg:block">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/img/hero-fleet.png"
              alt="EcoFleet service fleet"
              className="block h-auto w-full object-cover"
              style={{
                // Rectangular feather: fade all four edges, keep the box shape.
                WebkitMaskImage:
                  "linear-gradient(to right, transparent 0%, black 14%, black 86%, transparent 100%), linear-gradient(to bottom, transparent 0%, black 14%, black 86%, transparent 100%)",
                WebkitMaskComposite: "source-in",
                maskImage:
                  "linear-gradient(to right, transparent 0%, black 14%, black 86%, transparent 100%), linear-gradient(to bottom, transparent 0%, black 14%, black 86%, transparent 100%)",
                maskComposite: "intersect",
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
