"use client";

import { useEffect, useState } from "react";
import Logo from "./Logo";

/**
 * R2 splash: a premium, minimalist full-screen introduction shown once per
 * session before the site. Blue-Ink field, centered logo, subtle animated dot
 * pattern, no navigation, a single CTA. Grant Thornton-style pacing.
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
      className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden bg-blue-950 text-white"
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
      {/* Soft radial glow behind the lockup */}
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{ background: "radial-gradient(ellipse 55% 45% at 50% 44%, rgba(31,76,143,0.55) 0%, transparent 70%)" }}
      />

      <div className="relative mx-auto max-w-3xl px-6 text-center">
        <div className="flex justify-center">
          <Logo light className="h-16 sm:h-20" />
        </div>
        <p className="mt-14 font-display text-xs font-700 uppercase tracking-[0.35em] text-orange sm:text-sm">
          Fleet Operations Partner
        </p>
        <h1 className="mt-6 font-display text-5xl font-800 leading-[1.04] tracking-tight sm:text-7xl">
          Fleet Operations,
          <br />
          Simplified.
        </h1>
        <p className="mx-auto mt-7 max-w-xl text-base leading-relaxed text-white/75 sm:text-lg">
          Helping organizations simplify, manage, and optimize complex fleet
          operations through one integrated operational system.
        </p>
        <button
          onClick={enter}
          className="group mt-12 inline-flex items-center gap-3 border border-white/30 px-9 py-4 font-display text-sm font-700 uppercase tracking-[0.25em] transition hover:border-orange hover:bg-orange"
        >
          Enter Site
          <span aria-hidden="true" className="transition-transform group-hover:translate-x-1.5">&rarr;</span>
        </button>
      </div>
    </div>
  );
}
