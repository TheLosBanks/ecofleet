import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import { ARTICLES, getArticle } from "@/lib/articles";
type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return ARTICLES.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) return {};
  return {
    title: article.title,
    description: article.excerpt,
  };
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) notFound();

  return (
    <main>
      <PageHero
        eyebrow={article.category}
        title={article.title}
        subtitle={article.excerpt}
      />
      <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 md:py-24">
        <Reveal>
          <p className="mb-10 font-display text-xs font-700 uppercase tracking-[0.2em] text-charcoal/40">
            {article.readTime}
          </p>
          <div className="prose-fleet">
            {article.body.map((section, i) => (
              <section key={i} className={i > 0 ? "mt-10" : ""}>
                {section.heading && (
                  <h2 className="mb-4 font-display text-xl font-800 tracking-tight text-blue-950 sm:text-2xl">
                    {section.heading}
                  </h2>
                )}
                {section.paragraphs.map((p, j) => (
                  <p key={j} className="mt-4 text-base leading-relaxed text-charcoal/80 first:mt-0">
                    {p}
                  </p>
                ))}
                {section.bullets && section.bullets.length > 0 && (
                  <ul className="mt-4 space-y-2">
                    {section.bullets.map((b, j) => (
                      <li key={j} className="flex items-start gap-3 text-base leading-relaxed text-charcoal/80">
                        <span className="mt-2 h-1 w-4 flex-none bg-orange/70" aria-hidden="true" />
                        {b}
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>
        </Reveal>

        <Reveal>
          <div className="mt-16 border border-charcoal/10 bg-gray p-8 sm:p-10">
            <p className="font-display text-xs font-700 uppercase tracking-[0.2em] text-blue">EcoFleet</p>
            <h3 className="mt-3 font-display text-xl font-800 tracking-tight text-blue-950 sm:text-2xl">
              Ready to simplify your fleet operations?
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-charcoal/70">
              EcoFleet partners with organizations across airports, healthcare, municipal, and commercial fleets to deliver integrated operations under one coordinated system.
            </p>
            <Link
              href="/contact"
              className="mt-6 inline-block bg-orange px-8 py-3.5 font-display text-sm font-700 uppercase tracking-[0.18em] text-white transition hover:bg-orange-600"
            >
              Schedule a Conversation
            </Link>
          </div>
        </Reveal>

        <Reveal>
          <div className="mt-10 border-t border-charcoal/10 pt-10">
            <Link href="/resources" className="inline-flex items-center gap-2 font-display text-sm font-700 uppercase tracking-[0.18em] text-blue transition hover:text-orange">
              <span aria-hidden="true">&larr;</span> All Resources
            </Link>
          </div>
        </Reveal>
      </div>
    </main>
  );
}
