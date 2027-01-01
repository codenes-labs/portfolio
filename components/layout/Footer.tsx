import { ExternalLinkNote } from "@/components/ui/ExternalLinkNote";
import { Wordmark } from "@/components/ui/Wordmark";
import type { PortfolioContent } from "@/content/types";
import { sectionIds } from "@/domain/navigation/sections";

export function Footer({ content }: { content: PortfolioContent }) {
  const { footer, brand, ui } = content;

  return (
    <footer className="tinta">
      <div className="l">
        <a
          className="marca"
          href={`#${sectionIds.home}`}
          aria-label={ui.backHomeLabel}
        >
          <Wordmark name={brand.name} />
        </a>
        <p>
          {footer.madeWith}{" "}
          <span role="img" aria-label={footer.heartLabel}>
            ♥
          </span>{" "}
          {footer.madeBy}{" "}
          <a href={footer.makerUrl} target="_blank" rel="noopener noreferrer">
            {footer.makerName}
            <ExternalLinkNote text={ui.opensInNewTab} />
          </a>
        </p>
        <p>{footer.copyright}</p>
      </div>
    </footer>
  );
}
