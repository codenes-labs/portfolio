import { DetailsDialog } from "@/components/sections/DetailsDialog";
import { ExternalLinkNote } from "@/components/ui/ExternalLinkNote";
import type { PortfolioContent } from "@/content/types";
import { sectionIds } from "@/domain/navigation/sections";

export function Experience({ content }: { content: PortfolioContent }) {
  const { experience: exp, stack, ui } = content;

  return (
    <section className="exp" id={sectionIds.experience}>
      <div className="l">
        <h2>{exp.heading}</h2>
        <div className="onde">
          <strong>{exp.company}</strong>
          <span>{exp.location}</span>
          <DetailsDialog
            openLabel={exp.detailsLabel}
            heading={exp.details.heading}
            backLabel={exp.details.backLabel}
          >
            <dl className="feitos">
              {exp.details.items.map((item) => (
                <div key={item.title}>
                  <dt>{item.title}</dt>
                  <dd>{item.text}</dd>
                </div>
              ))}
            </dl>
            <div className="tec">
              <h3>{exp.details.techHeading}</h3>
              <dl className="linhas">
                {stack.groups.map((group) => (
                  <div key={group.id}>
                    <dt>{group.label}</dt>
                    <dd>
                      {group.items.map((item, index) => (
                        <span key={item.label}>
                          {item.label}
                          {index < group.items.length - 1 ? "," : ""}{" "}
                        </span>
                      ))}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </DetailsDialog>
        </div>
        <ol className="tempo">
          {exp.timeline.map((step) => (
            <li
              key={step.role}
              style={{ "--n": step.weight } as React.CSSProperties}
            >
              <b>{step.role}</b>
              <span>{step.period}</span>
            </li>
          ))}
        </ol>
        <div className="tres">
          <div>
            <h3>{exp.doHeading}</h3>
            <ul>
              {exp.doItems.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div>
            <h3>{exp.toolsHeading}</h3>
            <dl className="fe">
              {exp.tools.map((tool) => (
                <div key={tool.label}>
                  <dt>{tool.label}</dt>
                  <dd>{tool.value}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="fo">
            <h3>{exp.educationHeading}</h3>
            {exp.education.map((item) => (
              <div key={item.title}>
                <p>
                  <b>{item.title}</b>
                  <br />
                  {item.detail}
                </p>
                {item.link ? (
                  <a
                    className="lk"
                    href={item.link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {item.link.label}
                    <ExternalLinkNote text={ui.opensInNewTab} />
                  </a>
                ) : null}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
