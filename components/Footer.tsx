import Link from "next/link";
import { BRAND, NAV, SYSTEM } from "@/lib/brand";
import Logo from "./Logo";

export default function Footer() {
  return (
    <footer className="bg-blue-950 text-white/70">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 md:grid-cols-4">
        <div className="md:col-span-2">
          <Logo light />
          <p className="mt-5 max-w-sm leading-relaxed">
            A Fleet Operations Partner helping organizations simplify, manage,
            and optimize complex fleet operations through one integrated system.
          </p>
          <p className="mt-5 font-display text-lg font-600 text-white">{BRAND.promise}</p>
        </div>
        <nav className="text-sm" aria-label="Pages">
          <p className="mb-4 font-display font-700 uppercase tracking-wider text-white">Company</p>
          <ul className="space-y-2.5">
            {NAV.map((n) => (
              <li key={n.href}><Link href={n.href} className="hover:text-orange">{n.label}</Link></li>
            ))}
          </ul>
        </nav>
        <div className="text-sm">
          <p className="mb-4 font-display font-700 uppercase tracking-wider text-white">The System</p>
          <ul className="space-y-2.5">
            {SYSTEM.map((s) => (
              <li key={s.key}><Link href="/solutions" className="hover:text-orange">{s.key}</Link></li>
            ))}
          </ul>
          <a href={`mailto:${BRAND.email}`} className="mt-5 inline-block font-bold text-orange hover:underline">{BRAND.email}</a>
        </div>
      </div>
      <div className="border-t border-white/10 py-5">
        <p className="mx-auto max-w-6xl px-4 text-xs text-white/40 sm:px-6">
          © {new Date().getFullYear()} {BRAND.legalName}. {BRAND.promise}
        </p>
      </div>
    </footer>
  );
}
