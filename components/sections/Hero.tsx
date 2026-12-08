import { PortraitCard } from "@/components/ui/PortraitCard";
import { ResumeButton } from "@/components/sections/ResumeButton";
import { StableLocale } from "@/components/ui/StableLocale";
import { contentEn } from "@/content/en";
import { contentPt } from "@/content/pt";
import type { HeroContent, PortfolioContent } from "@/content/types";
import { getHeroCtas } from "@/domain/content/hero-ctas";
import { sectionIds } from "@/domain/navigation/sections";

const subtitle = (hero: HeroContent) => (
  <p className="max-w-[40rem] text-lg text-ink-muted md:text-xl">{hero.subtitle}</p>
);

const highlights = (hero: HeroContent) => (
  <ul className="space-y-1.5 text-ink-foreground">
    {hero.highlights.map((line) => (
      <li key={line} className="flex gap-2.5 text-base">
        <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-ink-accent" aria-hidden="true" />
        {line}
      </li>
    ))}
  </ul>
);

const roleLine = (hero: HeroContent) => (
  <p className="font-mono text-sm text-ink-muted">{hero.roleLine}</p>
);

export function Hero({ content }: { content: PortfolioContent }) {
  const { person, hero, ui } = content;
  const ctas = getHeroCtas(content);
  // The other languages' text keeps this block the same size when the language changes.
  const others = [contentPt.hero, contentEn.hero].filter((h) => h !== hero);

  return (
    <section
      id={sectionIds.home}
      aria-labelledby="hero-title"
      className="relative overflow-hidden bg-ink text-ink-foreground"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 size-[28rem] rounded-full bg-ink-accent/10 blur-3xl"
      />
      <div className="container-site relative grid items-center gap-10 py-12 lg:min-h-[70vh] lg:grid-cols-12 lg:gap-12 lg:py-20">
        {person.photoPath ? (
          <div className="lg:order-2 lg:col-span-5">
            <PortraitCard
              src={person.photoPath}
              alt={ui.portraitAlt}
              priority
            />
          </div>
        ) : null}
        <div className="lg:order-1 lg:col-span-7">
          <p className="section-label on-ink">{hero.eyebrow}</p>
          <h1
            id="hero-title"
            className="mt-4 text-[2.5rem] leading-[1.05] font-extrabold tracking-[-0.02em] break-words md:text-6xl lg:text-7xl"
          >
            {person.fullName}
            <span className="text-ink-accent" aria-hidden="true">
              .
            </span>
          </h1>
          <StableLocale className="mt-5" ghosts={others.map((h) => subtitle(h))}>
            {subtitle(hero)}
          </StableLocale>
          <StableLocale className="mt-5" ghosts={others.map((h) => highlights(h))}>
            {highlights(hero)}
          </StableLocale>
          <StableLocale className="mt-5" ghosts={others.map((h) => roleLine(h))}>
            {roleLine(hero)}
          </StableLocale>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a
              href={ctas.primary.href}
              className="inline-flex min-h-12 items-center justify-center rounded-full bg-ink-accent px-7 font-semibold text-ink hover:opacity-90"
            >
              {ctas.primary.label}
            </a>
            <ResumeButton resume={content.resume} tone="ink" opensInNewTab={ui.opensInNewTab} />
          </div>
        </div>
      </div>
    </section>
  );
}
