import { ExternalLinkNote } from "@/components/ui/ExternalLinkNote";
import { Wordmark } from "@/components/ui/Wordmark";
import type { PortfolioContent } from "@/content/types";
import { sectionIds } from "@/domain/navigation/sections";

export function Footer({ content }: { content: PortfolioContent }) {
  const { footer, nav, contact, brand, ui } = content;
  const links = [
    { href: `#${sectionIds.experience}`, label: nav.experience },
    { href: `#${sectionIds.stack}`, label: nav.stack },
    { href: `#${sectionIds.projects}`, label: nav.projects },
    { href: `#${sectionIds.certification}`, label: nav.certification },
    { href: `#${sectionIds.contact}`, label: nav.contact },
  ];
  const external = [
    { href: contact.linkedinUrl, label: "LinkedIn" },
    { href: contact.githubUrl, label: "GitHub" },
  ];

  return (
    <footer className="bg-ink text-ink-foreground">
      <div className="container-site grid gap-10 py-12 md:grid-cols-[1.5fr_1fr_1fr]">
        <div>
          <Wordmark name={brand.name} />
          <p className="mt-3 max-w-xs text-sm text-ink-muted">
            {footer.brandBlurb}
          </p>
        </div>
        <nav aria-labelledby="footer-nav">
          <h2 id="footer-nav" className="section-label on-ink">
            {footer.navHeading}
          </h2>
          <ul className="mt-3 space-y-1">
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="inline-flex min-h-8 items-center text-sm text-ink-muted hover:text-ink-foreground"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <h2 className="section-label on-ink">{footer.connectHeading}</h2>
          <ul className="mt-3 space-y-1">
            {external.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-8 items-center text-sm text-ink-muted hover:text-ink-foreground"
                >
                  {link.label}
                  <ExternalLinkNote text={ui.opensInNewTab} />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="container-site flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t border-white/10 py-6 text-sm text-ink-muted">
        <p>{footer.copyright}</p>
        <p className="whitespace-nowrap">
          {footer.madeWith}{" "}
          <span aria-hidden="true" className="text-ink-accent">
            ♥
          </span>
          <span className="sr-only">{footer.heartLabel}</span>{" "}
          {footer.madeWithTail}
        </p>
      </div>
    </footer>
  );
}
