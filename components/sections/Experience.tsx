import { Icon, type IconName } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { PortfolioContent } from "@/content/types";
import { sectionIds } from "@/domain/navigation/sections";

const differentiatorIcon: Record<string, IconName> = {
  databases: "database",
  quality: "quality",
  devops: "devops",
  "ai-dev": "sparkles",
};

export function Experience({ content }: { content: PortfolioContent }) {
  const { experience, differentiators, nav } = content;
  const headingId = "experience-title";

  return (
    <section
      id={sectionIds.experience}
      aria-labelledby={headingId}
      className="py-16 md:py-24"
    >
      <div className="container-site">
        <SectionHeading
          id={headingId}
          index="01"
          label={nav.experience}
          title={experience.heading}
        />
        <ol className="space-y-4">
          {experience.items.map((item) => (
            <li
              key={item.id}
              className="rounded-card border border-border bg-card p-5 shadow-[var(--shadow-card)]"
            >
              <h3 className="text-lg font-bold">{item.role}</h3>
              <p className="text-muted-foreground">{item.company}</p>
              <p className="mt-2 font-mono text-xs text-muted-foreground">
                {item.period} · {item.locationLabel}: {item.location}
              </p>
              {item.timeline ? (
                <p className="mt-1 font-mono text-xs text-muted-foreground">
                  {item.timeline}
                </p>
              ) : null}
              <ul className="mt-4 space-y-2">
                {item.highlights.map((line) => (
                  <li key={line} className="flex gap-2.5 text-sm">
                    <span className="mt-0.5 shrink-0 text-label">
                      <Icon name="check" className="size-4" />
                    </span>
                    {line}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>

        <h3 className="mt-14 mb-6 text-lg font-bold md:text-xl">
          {differentiators.heading}
        </h3>
        <ul className="grid grid-cols-[minmax(0,1fr)] gap-5 sm:grid-cols-2">
          {differentiators.items.map((item) => (
            <li
              key={item.id}
              className="rounded-card border border-border bg-card p-5 shadow-[var(--shadow-card)]"
            >
              <span className="text-label">
                <Icon name={differentiatorIcon[item.id] ?? "sparkles"} className="size-6" />
              </span>
              <h4 className="mt-3 text-lg font-bold">{item.title}</h4>
              <p className="mt-1 text-sm text-muted-foreground">{item.description}</p>
            </li>
          ))}
        </ul>

        <h3 className="mt-14 mb-6 text-lg font-bold md:text-xl">
          {differentiators.work.heading}
        </h3>
        <ul className="grid grid-cols-[minmax(0,1fr)] gap-5 sm:grid-cols-2">
          {differentiators.work.items.map((item) => (
            <li
              key={item.title}
              className="rounded-card border border-border bg-card p-5 shadow-[var(--shadow-card)]"
            >
              <span className="text-label">
                <Icon name="check" className="size-6" />
              </span>
              <h4 className="mt-3 text-lg font-bold">{item.title}</h4>
              <p className="mt-1 text-sm text-muted-foreground">{item.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
