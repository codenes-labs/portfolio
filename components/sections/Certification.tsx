import { ExternalLinkNote } from "@/components/ui/ExternalLinkNote";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { PortfolioContent } from "@/content/types";
import { sectionIds } from "@/domain/navigation/sections";

export function Certification({ content }: { content: PortfolioContent }) {
  const { certification: cert, nav, ui } = content;
  const headingId = "certification-title";
  const facts = [
    { label: cert.labels.issuer, value: cert.issuer },
    { label: cert.labels.workload, value: cert.workload },
    { label: cert.labels.period, value: cert.period },
    { label: cert.labels.issuedAt, value: cert.issuedAt },
  ];

  return (
    <section
      id={sectionIds.certification}
      aria-labelledby={headingId}
      className="py-16 md:py-24"
    >
      <div className="container-site">
        <SectionHeading
          id={headingId}
          index="04"
          label={nav.certification}
          title={cert.title}
        />
        <div className="grid grid-cols-[minmax(0,1fr)] gap-5 lg:grid-cols-3">
        <article className="rounded-card border border-border bg-card p-6 break-words shadow-[var(--shadow-card)] md:p-8 lg:col-span-2">
          <div className="flex items-start gap-4">
            <span className="text-label">
              <Icon name="award" className="size-8" />
            </span>
            <div className="min-w-0">
              <h3 className="text-lg font-bold break-words sm:text-xl md:text-2xl">{cert.name}</h3>
              <p className="mt-1 text-muted-foreground">
                {cert.program} · {cert.partners}
              </p>
            </div>
          </div>
          <dl className="mt-6 grid gap-4 sm:grid-cols-2">
            {facts.map((fact) => (
              <div key={fact.label}>
                <dt className="font-mono text-xs tracking-[0.12em] text-muted-foreground uppercase">
                  {fact.label}
                </dt>
                <dd className="font-medium">{fact.value}</dd>
              </div>
            ))}
          </dl>
          <h4 className="mt-8 font-mono text-xs tracking-[0.12em] text-muted-foreground uppercase">
            {cert.modulesHeading}
          </h4>
          <ul className="mt-3 grid gap-2 sm:grid-cols-2">
            {cert.modules.map((module) => (
              <li key={module} className="flex gap-2 text-sm">
                <span className="text-label">
                  <Icon name="check" className="size-4" />
                </span>
                {module}
              </li>
            ))}
          </ul>
          <a
            href={cert.certificateUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex min-h-12 items-center gap-2 rounded-full border border-foreground/30 px-6 font-semibold hover:bg-muted"
          >
            {cert.viewCertificateLabel}
            <Icon name="arrow" className="size-4" />
            <ExternalLinkNote text={ui.opensInNewTab} />
          </a>
        </article>
        <aside
          aria-labelledby="education-title"
          className="h-fit rounded-card border border-border bg-card p-6 shadow-[var(--shadow-card)]"
        >
          <span className="text-label">
            <Icon name="quality" className="size-7" />
          </span>
          <h3 id="education-title" className="mt-3 font-mono text-xs tracking-[0.12em] text-muted-foreground uppercase">
            {cert.educationHeading}
          </h3>
          <ul className="mt-2 space-y-2">
            {cert.education.map((item) => (
              <li key={item.course}>
                <span className="font-semibold">
                  {item.course} — {item.institution}
                </span>
                <span className="mt-2 block w-fit rounded-full border border-border px-3 py-0.5 font-mono text-xs text-muted-foreground">
                  {item.status}
                </span>
              </li>
            ))}
          </ul>
        </aside>
        </div>
      </div>
    </section>
  );
}
