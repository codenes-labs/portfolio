import { CopyEmail } from "@/components/sections/CopyEmail";
import { FreelancerButton } from "@/components/sections/FreelancerButton";
import { ResumeButton } from "@/components/sections/ResumeButton";
import { ExternalLinkNote } from "@/components/ui/ExternalLinkNote";
import type { PortfolioContent } from "@/content/types";
import { sectionIds } from "@/domain/navigation/sections";

export function Contact({ content }: { content: PortfolioContent }) {
  const { contactSection: section, contact, ui, resume } = content;

  return (
    <section className="cont" id={sectionIds.contact}>
      <div className="l">
        <div className="fale">
          <h2>{section.title}</h2>
          <div className="vias">
            {contact.email ? (
              <CopyEmail
                email={contact.email}
                copyLabel={ui.copyEmail}
                copiedLabel={ui.emailCopied}
              />
            ) : null}
            <div className="redes">
              <a
                className="lk"
                href={contact.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                {section.linkedinLabel}
                <ExternalLinkNote text={ui.opensInNewTab} />
              </a>
              <a
                className="lk"
                href={contact.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                {section.githubLabel}
                <ExternalLinkNote text={ui.opensInNewTab} />
              </a>
              <ResumeButton
                resume={resume}
                opensInNewTab={ui.opensInNewTab}
                label={resume.label}
              />
              <FreelancerButton copy={content.freelancer} className="lk" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
