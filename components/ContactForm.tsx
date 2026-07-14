"use client";

import { useState } from "react";
import { BRAND, INDUSTRIES } from "@/lib/brand";

export default function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "sending") return;
    setStatus("sending");
    const data = Object.fromEntries(new FormData(e.currentTarget));
    try {
      const r = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!r.ok) throw new Error();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div className="border border-blue/20 bg-gray p-8 text-center">
        <p className="font-display text-2xl font-800 tracking-tight text-blue-950">Thank you.</p>
        <p className="mt-3 text-charcoal/70">
          We&apos;ve received your message and will reach out to learn about your
          operation. For anything time-sensitive, call{" "}
          <a href={BRAND.phoneHref} className="font-bold text-blue">{BRAND.phone}</a>.
        </p>
      </div>
    );
  }

  const field =
    "border border-charcoal/20 bg-white px-3.5 py-3 text-base font-normal text-charcoal outline-none focus:border-blue focus:ring-2 focus:ring-blue/15";

  return (
    <form onSubmit={handleSubmit} className="grid gap-4 border border-charcoal/10 bg-white p-6 shadow-[0_30px_60px_-30px_rgba(14,38,71,0.35)] sm:p-8">
      <input type="text" name="company_hp" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-1.5 text-sm font-semibold">
          Name
          <input name="name" required autoComplete="name" className={field} placeholder="Your name" />
        </label>
        <label className="grid gap-1.5 text-sm font-semibold">
          Work email
          <input name="email" type="email" required autoComplete="email" className={field} placeholder="you@organization.com" />
        </label>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-1.5 text-sm font-semibold">
          Phone
          <input name="phone" type="tel" autoComplete="tel" className={field} placeholder="(555) 555-0100" />
        </label>
        <label className="grid gap-1.5 text-sm font-semibold">
          Organization
          <input name="organization" className={field} placeholder="Company / agency" />
        </label>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-1.5 text-sm font-semibold">
          Industry
          <select name="industry" defaultValue="" className={field}>
            <option value="" disabled>Select one</option>
            {INDUSTRIES.map((i) => <option key={i.name}>{i.name}</option>)}
            <option>Other</option>
          </select>
        </label>
        <label className="grid gap-1.5 text-sm font-semibold">
          Locations
          <select name="locations" defaultValue="" className={field}>
            <option value="" disabled>Number of sites</option>
            <option>1 location</option>
            <option>2–5 locations</option>
            <option>6–20 locations</option>
            <option>21+ locations</option>
          </select>
        </label>
      </div>
      <label className="grid gap-1.5 text-sm font-semibold">
        Primary fleet challenge
        <input name="challenge" className={field} placeholder="e.g. vendor sprawl, uptime, reporting visibility" />
      </label>
      <label className="grid gap-1.5 text-sm font-semibold">
        Tell us about your operation
        <textarea name="message" rows={4} className={field} placeholder="Fleet size, locations, and the operational challenges you're looking to solve." />
      </label>
      <button
        type="submit"
        disabled={status === "sending"}
        className="bg-orange px-6 py-4 font-display text-sm font-700 uppercase tracking-[0.18em] text-white transition hover:bg-orange-600 disabled:opacity-60"
      >
        {status === "sending" ? "Sending…" : "Schedule a Conversation"}
      </button>
      {status === "error" && (
        <p className="text-center text-sm font-semibold text-red-600">
          Something went wrong. Please call {BRAND.phone} instead.
        </p>
      )}
    </form>
  );
}
