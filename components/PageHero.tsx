import Reveal from "./Reveal";

export default function PageHero({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <section className="bg-blue-950 text-white">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 md:py-28">
        <div className="max-w-3xl">
          {eyebrow && (
            <Reveal>
              <p className="font-display text-xs font-700 uppercase tracking-[0.35em] text-orange sm:text-sm">{eyebrow}</p>
            </Reveal>
          )}
          <Reveal delay={120}>
            <h1 className="mt-5 font-display text-5xl font-800 leading-[1.0] tracking-tight sm:text-7xl">{title}</h1>
          </Reveal>
          {subtitle && (
            <Reveal delay={240}>
              <p className="mt-7 max-w-2xl text-lg leading-relaxed text-white/80 sm:text-xl">{subtitle}</p>
            </Reveal>
          )}
        </div>
      </div>
    </section>
  );
}
