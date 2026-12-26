import { ExternalLinkNote } from "@/components/ui/ExternalLinkNote";
import { Icon } from "@/components/ui/Icon";
import { Tag } from "@/components/ui/Tag";
import type { PortfolioContent, ProjectItem } from "@/content/types";

type ProjectCardProps = {
  project: ProjectItem;
  labels: PortfolioContent["projectsSection"];
  ui: PortfolioContent["ui"];
};

export function ProjectCard({ project, labels, ui }: ProjectCardProps) {
  const hasLink = project.url !== null;
  const inDevelopment = project.status === "in-development";
  const titleId = `project-${project.id}`;

  return (
    <li
      className={`relative flex flex-col rounded-card border bg-ink-card p-6 ${
        hasLink
          ? "border-white/10 transition duration-150 hover:-translate-y-0.5 hover:border-ink-accent motion-reduce:transition-none motion-reduce:hover:translate-y-0 active:translate-y-0"
          : "border-dashed border-white/25"
      }`}
    >
      <div className="flex flex-wrap items-start justify-between gap-x-3 gap-y-2">
        <h3 id={titleId} className="text-xl font-bold">
          {hasLink ? (
            <a
              href={project.url!}
              target="_blank"
              rel="noopener noreferrer"
              className="after:absolute after:inset-0 after:rounded-card focus-visible:after:outline-2 focus-visible:after:outline-offset-2 focus-visible:after:outline-ink-accent"
            >
              {project.name}
              <ExternalLinkNote text={ui.opensInNewTab} />
            </a>
          ) : (
            project.name
          )}
        </h3>
        {!inDevelopment ? (
          <span className="inline-flex shrink-0 items-center gap-1.5 text-xs font-medium text-ink-foreground">
            <span className="size-2 rounded-full bg-emerald-400" aria-hidden="true" />
            {ui.statusLive}
          </span>
        ) : (
          <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-amber-400/60 px-2.5 py-0.5 text-xs font-medium text-amber-300">
            <span className="size-2 rounded-full bg-amber-300" aria-hidden="true" />
            {labels.inDevelopmentLabel}
          </span>
        )}
      </div>
      <p className="mt-3 text-sm text-ink-muted">{project.summary}</p>
      {project.stack.length > 0 ? (
        <ul
          aria-label={labels.stackLabel}
          className="mt-4 flex flex-wrap gap-2"
        >
          {project.stack.slice(0, 4).map((tech) => (
            <li key={tech}>
              <Tag tone="ink">{tech}</Tag>
            </li>
          ))}
        </ul>
      ) : null}
      {project.testing ? (
        <p className="mt-4 text-sm text-ink-muted">
          <span className="font-semibold text-ink-foreground">
            {labels.testingLabel}:
          </span>{" "}
          {project.testing}
        </p>
      ) : null}
      <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-2 pt-6 text-sm font-semibold">
        {hasLink ? (
          <span className="inline-flex items-center gap-1 text-ink-accent">
            {ui.openProject}
            <Icon name="arrow" className="size-4" />
          </span>
        ) : (
          <span className="text-ink-muted">{ui.comingSoon}</span>
        )}
        {project.repoUrl ? (
          <a
            href={project.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="relative z-10 inline-flex min-h-11 items-center gap-1 text-ink-foreground underline-offset-4 hover:underline"
          >
            {labels.repoLinkLabel}
            <Icon name="github" className="size-4" />
            <ExternalLinkNote text={ui.opensInNewTab} />
          </a>
        ) : null}
      </div>
    </li>
  );
}
