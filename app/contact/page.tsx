import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import ContactForm from "@/components/ContactForm";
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
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="grid gap-10 md:grid-cols-[0.85fr_1.15fr]">
          <div>
            <h2 className="font-display text-2xl font-700 text-blue">Start a conversation.</h2>
            <p className="mt-4 leading-relaxed text-charcoal/75">
              Whether you&apos;re solving a specific operational challenge or
              exploring a more integrated approach to fleet management, we&apos;ll
              evaluate your operation and build a scalable support model around
              your goals.
            </p>
            <dl className="mt-8 space-y-4 text-sm">
              <div>
                <dt className="font-display font-700 uppercase tracking-wide text-orange">Phone</dt>
                <dd><a href={BRAND.phoneHref} className="font-semibold text-blue hover:underline">{BRAND.phone}</a></dd>
              </div>
              <div>
                <dt className="font-display font-700 uppercase tracking-wide text-orange">Email</dt>
                <dd><a href={`mailto:${BRAND.email}`} className="font-semibold text-blue hover:underline">{BRAND.email}</a></dd>
              </div>
            </dl>
          </div>
          <ContactForm />
        </div>
      </section>
    </main>
  );
}
