import { SectionHeading } from "@/components/ui/SectionHeading";
import { StackIcon } from "@/components/ui/StackIcon";
import type { PortfolioContent } from "@/content/types";
import { sectionIds } from "@/domain/navigation/sections";

export function Stack({ content }: { content: PortfolioContent }) {
  const { stack, nav } = content;
  const headingId = "stack-title";

  return (
    <section
      id={sectionIds.stack}
      aria-labelledby={headingId}
      className="bg-muted py-16 md:py-24"
    >
      <div className="container-site">
        <SectionHeading
          id={headingId}
          index="03"
          label={nav.stack}
          title={stack.title}
          intro={stack.intro}
        />
        <div className="grid grid-cols-[minmax(0,1fr)] gap-8 md:grid-cols-3">
          {stack.groups.map((group) => (
            <div key={group.id}>
              <h3 className="font-mono text-xs font-medium tracking-[0.12em] text-muted-foreground uppercase">
                {group.label}
              </h3>
              <p className="mt-1 text-sm text-muted-foreground">{group.note}</p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li
                    key={item.label}
                    className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-3 py-1.5 font-mono text-sm"
                  >
                    <StackIcon iconSlug={item.iconSlug} />
                    {item.label}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
