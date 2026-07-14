import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import ContactForm from "@/components/ContactForm";
import Reveal from "@/components/Reveal";
import { BRAND } from "@/lib/brand";

export const metadata: Metadata = {
  title: "Contact",
  description: "Tell us about your operation and we'll help identify opportunities to improve performance, visibility, and efficiency.",
};

export default function ContactPage() {
  return (
    <main>
      <PageHero
        title="Let's Simplify Fleet Operations."
        subtitle="Tell us about your operation and we'll help identify opportunities to improve performance, visibility, and efficiency."
      />
      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6 md:py-28">
        <div className="grid gap-12 md:grid-cols-[0.85fr_1.15fr]">
          <Reveal>
            <div>
              <h2 className="font-display text-2xl font-800 tracking-tight text-blue-950 sm:text-3xl">Start a conversation.</h2>
              <p className="mt-5 text-lg leading-relaxed text-charcoal/75">
                Whether you&apos;re solving a specific operational challenge or
                exploring a more integrated approach to fleet management, we&apos;ll
                evaluate your operation and build a scalable support model around
                your goals.
              </p>
              <dl className="mt-9 space-y-5 text-sm">
                <div>
                  <dt className="font-display font-700 uppercase tracking-[0.18em] text-orange">Phone</dt>
                  <dd className="mt-1"><a href={BRAND.phoneHref} className="font-semibold text-blue hover:underline">{BRAND.phone}</a></dd>
                </div>
                <div>
                  <dt className="font-display font-700 uppercase tracking-[0.18em] text-orange">Email</dt>
                  <dd className="mt-1"><a href={`mailto:${BRAND.email}`} className="font-semibold text-blue hover:underline">{BRAND.email}</a></dd>
                </div>
              </dl>
            </div>
          </Reveal>
          <Reveal delay={150}>
            <ContactForm />
          </Reveal>
        </div>
      </section>
    </main>
  );
}
