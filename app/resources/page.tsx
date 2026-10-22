import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import { ARTICLES } from "@/lib/articles";

export const metadata: Metadata = {
  title: "Resources",
  description: "Practical guidance, industry trends, and operational insights to help organizations improve fleet performance.",
};

export default function ResourcesPage() {
  const [featured, ...rest] = ARTICLES;

  return (
    <main>
      <PageHero
        eyebrow="Resources"
        title="Insights for Better Fleet Operations."
        subtitle="Practical guidance, industry trends, and operational insights designed to help organizations improve fleet performance."
      />
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 md:py-28">

        {/* Featured article */}
        <Reveal>
          <Link href={`/resources/${featured.slug}`} className="group block">
            <div className="grid overflow-hidden border border-charcoal/10 bg-white transition hover:border-blue lg:grid-cols-[1fr_1.2fr]">
              <div className="relative min-h-[260px]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/img/dispatch.jpg" alt="EcoFleet airport shuttle operations" className="absolute inset-0 h-full w-full object-cover" />
              </div>
              <div className="p-9 sm:p-12">
                <p className="font-display text-xs font-700 uppercase tracking-[0.25em] text-blue">Featured · {featured.category}</p>
                <h2 className="mt-4 font-display text-2xl font-800 leading-snug tracking-tight text-blue-950 group-hover:text-blue sm:text-3xl">
                  {featured.title}
                </h2>
                <p className="mt-4 max-w-xl text-base leading-relaxed text-charcoal/70">{featured.excerpt}</p>
                <p className="mt-7 inline-flex items-center gap-2 font-display text-sm font-700 uppercase tracking-[0.18em] text-blue transition group-hover:text-orange">
                  Read Article <span aria-hidden="true">&rarr;</span>
                </p>
              </div>
            </div>
          </Link>
        </Reveal>

        <p className="mt-10 text-center">
          <a href="/flyer" target="_blank" rel="noopener" className="inline-flex items-center gap-2 font-display text-sm font-700 uppercase tracking-[0.18em] text-blue transition hover:text-orange">
            Download our one-page overview <span aria-hidden="true">&rarr;</span>
          </a>
        </p>

        {/* Article grid */}
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {rest.map((article, i) => (
            <Reveal key={article.slug} delay={i * 80} className="h-full">
              <Link href={`/resources/${article.slug}`} className="group flex h-full flex-col border border-charcoal/10 bg-white p-8 transition hover:border-blue">
                <p className="font-display text-xs font-700 uppercase tracking-[0.18em] text-blue">{article.category}</p>
                <h3 className="mt-3 font-display text-lg font-800 leading-snug tracking-tight text-blue-950 group-hover:text-blue">{article.title}</h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-charcoal/70">{article.excerpt}</p>
                <p className="mt-6 inline-flex items-center gap-2 font-display text-xs font-700 uppercase tracking-[0.18em] text-orange">
                  Read Article <span aria-hidden="true">&rarr;</span>
                </p>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </main>
  );
}
