import Image from "next/image";

import { ResumeButton } from "@/components/sections/ResumeButton";
import type { PortfolioContent } from "@/content/types";
import { sectionIds } from "@/domain/navigation/sections";

export function Hero({ content }: { content: PortfolioContent }) {
  const { person, hero, resume, ui } = content;
  const [first, ...rest] = person.fullName.split(" ");

  return (
    <section className="hero" id={sectionIds.home}>
      <div className="luz" aria-hidden="true" />
      {person.photoPath ? (
        <Image
          className="eu"
          src={person.photoPath}
          width={800}
          height={1000}
          alt={ui.portraitAlt}
          priority
        />
      ) : null}
      <div className="l">
        <div className="apr">
          <p className="papel">{person.role}</p>
          <p className="lead">{hero.lead}</p>
          <div className="acoes">
            <a className="bt" href={`#${sectionIds.projects}`}>
              {hero.primaryCtaLabel}
            </a>
            <ResumeButton resume={resume} opensInNewTab={ui.opensInNewTab} />
          </div>
        </div>
        <h1>
          <span>{first}</span> <span>{rest.join(" ")}<i aria-hidden="true" /></span>
        </h1>
      </div>
    </section>
  );
}
