import Link from "next/link";
import { NAV } from "@/lib/brand";
import Logo from "./Logo";

export default function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-charcoal/10 bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-18 max-w-6xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6">
        <Link href="/" aria-label="EcoFleet home">
          <Logo />
        </Link>
        <nav className="hidden items-center gap-7 text-sm font-semibold text-charcoal/75 lg:flex" aria-label="Primary">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} className="transition hover:text-blue">
              {n.label}
            </Link>
          ))}
        </nav>
        <Link
          href="/contact"
          className="rounded-md bg-blue px-5 py-2.5 text-sm font-bold text-white transition hover:bg-blue-800"
        >
          Schedule a Conversation
        </Link>
      </div>
    </header>
  );
}
