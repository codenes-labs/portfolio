import { getHeroCtas } from "@/domain/content/hero-ctas";
import type { PortfolioContent } from "@/content/types";

export function Hero({ content }: { content: PortfolioContent }) {
  const { person, hero, experience } = content;
  const ctas = getHeroCtas(content);
  const current = experience.items[0];

  return (
    <section
      aria-labelledby="hero-title"
      className="flex min-h-[85vh] items-center py-16"
    >
      <div className="container-site">
        <p className="section-label">{hero.eyebrow}</p>
        <h1
          id="hero-title"
          className="mt-4 text-[2.5rem] leading-[1.05] font-extrabold tracking-[-0.02em] break-words md:text-7xl"
        >
          {person.fullName}
          <span className="text-brand-dot" aria-hidden="true">
            .
          </span>
        </h1>
        <p className="mt-6 max-w-[40rem] text-lg text-muted-foreground md:text-xl">
          {hero.subtitle}
        </p>
        {current ? (
          <p className="mt-5 font-mono text-sm text-muted-foreground">
            {current.role} · {current.company}
          </p>
        ) : null}
        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <a
            href={ctas.primary.href}
            className="inline-flex min-h-12 items-center justify-center rounded-full bg-primary px-7 font-semibold text-primary-foreground hover:opacity-90"
          >
            {ctas.primary.label}
          </a>
          <a
            href={ctas.secondary.href}
            className="inline-flex min-h-12 items-center justify-center rounded-full border border-foreground/30 px-7 font-semibold hover:bg-muted"
          >
            {ctas.secondary.label}
          </a>
        </div>
      </div>
    </section>
  );
}
