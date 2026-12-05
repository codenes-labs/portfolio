import { SectionHeading } from "@/components/ui/SectionHeading";
import type { PortfolioContent } from "@/content/types";
import { sectionIds } from "@/domain/navigation/sections";

export function Experience({ content }: { content: PortfolioContent }) {
  const { experience } = content;
  const headingId = "experience-title";

  return (
    <section
      id={sectionIds.experience}
      aria-labelledby={headingId}
      className="pb-16 md:pb-24"
    >
      <div className="container-site">
        <SectionHeading
          id={headingId}
          index="02"
          label={experience.heading}
          title={experience.heading}
        />
        <div className="grid grid-cols-[minmax(0,1fr)] gap-10 md:grid-cols-2">
          <ol className="space-y-4">
            {experience.items.map((item) => (
              <li
                key={item.id}
                className="rounded-card border border-border bg-card p-5 shadow-[var(--shadow-card)]"
              >
                <h3 className="text-lg font-bold">{item.role}</h3>
                <p className="text-muted-foreground">{item.company}</p>
                <p className="mt-2 font-mono text-xs text-muted-foreground">
                  {item.period} · {item.location}
                </p>
              </li>
            ))}
          </ol>
          <div>
            <h3 className="mb-4 text-lg font-bold">
              {experience.educationHeading}
            </h3>
            <ul className="space-y-4">
              {experience.education.map((item) => (
                <li
                  key={item.course}
                  className="rounded-card border border-border bg-card p-5 shadow-[var(--shadow-card)]"
                >
                  <p className="font-semibold">{item.course}</p>
                  <p className="text-muted-foreground">{item.institution}</p>
                  <p className="mt-2 font-mono text-xs text-muted-foreground">
                    {item.period}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
