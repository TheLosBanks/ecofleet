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
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-20">
        {eyebrow && <p className="font-display text-sm font-700 uppercase tracking-[0.2em] text-orange">{eyebrow}</p>}
        <h1 className="mt-4 font-display text-4xl font-800 leading-[1.04] tracking-tight sm:text-6xl">{title}</h1>
        {subtitle && <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/80">{subtitle}</p>}
      </div>
    </section>
  );
}
