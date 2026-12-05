import { PortraitCard } from "@/components/ui/PortraitCard";
import { ResumeButton } from "@/components/sections/ResumeButton";
import type { PortfolioContent } from "@/content/types";
import { getHeroCtas } from "@/domain/content/hero-ctas";
import { sectionIds } from "@/domain/navigation/sections";

export function Hero({ content }: { content: PortfolioContent }) {
  const { person, hero, experience, ui } = content;
  const ctas = getHeroCtas(content);
  const current = experience.items[0];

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
              name={person.fullName}
              role={person.role}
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
          <p className="mt-5 max-w-[40rem] text-lg text-ink-muted md:text-xl">
            {hero.subtitle}
          </p>
          <ul className="mt-5 space-y-1.5 text-ink-foreground">
            {hero.highlights.map((line) => (
              <li key={line} className="flex gap-2.5 text-base">
                <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-ink-accent" aria-hidden="true" />
                {line}
              </li>
            ))}
          </ul>
          {current ? (
            <p className="mt-5 font-mono text-sm text-ink-muted">
              {current.role} · {current.company}
            </p>
          ) : null}
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a
              href={ctas.primary.href}
              className="inline-flex min-h-12 items-center justify-center rounded-full bg-ink-accent px-7 font-semibold text-ink hover:opacity-90"
            >
              {ctas.primary.label}
            </a>
            <a
              href={ctas.secondary.href}
              className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/30 px-7 font-semibold text-ink-foreground hover:bg-white/10"
            >
              {ctas.secondary.label}
            </a>
            <ResumeButton resume={content.resume} tone="ink" opensInNewTab={ui.opensInNewTab} />
          </div>
        </div>
      </div>
    </section>
  );
}
