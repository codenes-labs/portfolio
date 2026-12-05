import { ProjectCard } from "@/components/sections/ProjectCard";
import { ExternalLinkNote } from "@/components/ui/ExternalLinkNote";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { PortfolioContent } from "@/content/types";
import { getPublishedProjects } from "@/domain/content/get-portfolio-content";
import { sectionIds } from "@/domain/navigation/sections";

export function Projects({ content }: { content: PortfolioContent }) {
  const { projectsSection: labels, contact, ui, nav } = content;
  const projects = getPublishedProjects(content);
  const headingId = "projects-title";

  return (
    <section
      id={sectionIds.projects}
      aria-labelledby={headingId}
      className="on-ink bg-ink py-16 text-ink-foreground md:py-24"
    >
      <div className="container-site">
        <SectionHeading
          id={headingId}
          index="03"
          label={nav.projects}
          title={labels.title}
          intro={labels.intro}
          tone="ink"
        />
        {projects.length > 0 ? (
          <ul className="grid grid-cols-[minmax(0,1fr)] gap-5 sm:grid-cols-2">
            {projects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                labels={labels}
                ui={ui}
              />
            ))}
          </ul>
        ) : null}
        <a
          href={contact.repositoriesUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-8 inline-flex min-h-11 items-center gap-1.5 font-semibold text-ink-accent underline-offset-4 hover:underline"
        >
          {labels.allReposLabel}
          <Icon name="arrow" className="size-4" />
          <ExternalLinkNote text={ui.opensInNewTab} />
        </a>
      </div>
    </section>
  );
}
