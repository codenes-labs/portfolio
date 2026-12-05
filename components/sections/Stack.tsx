import { SectionHeading } from "@/components/ui/SectionHeading";
import { StackIcon } from "@/components/ui/StackIcon";
import type { PortfolioContent, SkillGroup } from "@/content/types";
import { sectionIds } from "@/domain/navigation/sections";

function StackGroup({ group }: { group: SkillGroup }) {
  const isPrimary = group.emphasis === "primary";
  const tag = isPrimary
    ? "gap-2 px-3.5 py-2 text-sm font-medium"
    : "gap-1.5 px-2.5 py-1 text-xs text-muted-foreground";

  return (
    <div>
      <h3
        className={`font-mono font-medium tracking-[0.12em] uppercase ${
          isPrimary ? "text-sm text-foreground" : "text-xs text-muted-foreground"
        }`}
      >
        {group.label}
      </h3>
      <ul className="mt-4 flex flex-wrap gap-2">
        {group.items.map((item) => (
          <li
            key={item.label}
            className={`inline-flex max-w-full items-center rounded-lg border border-border bg-card font-mono ${tag}`}
          >
            <StackIcon iconSlug={item.iconSlug} />
            <span className="min-w-0 break-words">{item.label}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Stack({ content }: { content: PortfolioContent }) {
  const { stack, nav } = content;
  const headingId = "stack-title";
  const primary = stack.groups.filter((g) => g.emphasis === "primary");
  const secondary = stack.groups.filter((g) => g.emphasis === "secondary");

  return (
    <section
      id={sectionIds.stack}
      aria-labelledby={headingId}
      className="bg-muted py-16 md:py-24"
    >
      <div className="container-site">
        <SectionHeading
          id={headingId}
          index="02"
          label={nav.stack}
          title={stack.title}
          intro={stack.intro}
        />
        <div className="grid grid-cols-[minmax(0,1fr)] gap-8 md:grid-cols-2">
          {primary.map((group) => (
            <StackGroup key={group.id} group={group} />
          ))}
        </div>
        <div className="mt-10 grid grid-cols-[minmax(0,1fr)] gap-8 border-t border-border pt-8 md:grid-cols-3">
          {secondary.map((group) => (
            <StackGroup key={group.id} group={group} />
          ))}
        </div>
      </div>
    </section>
  );
}
