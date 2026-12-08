import { CopyEmail } from "@/components/sections/CopyEmail";
import { FreelancerButton } from "@/components/sections/FreelancerButton";
import { ResumeButton } from "@/components/sections/ResumeButton";
import { ExternalLinkNote } from "@/components/ui/ExternalLinkNote";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { PortfolioContent } from "@/content/types";
import { sectionIds } from "@/domain/navigation/sections";

export function Contact({ content }: { content: PortfolioContent }) {
  const { contactSection: section, contact, ui, nav } = content;
  const headingId = "contact-title";
  const pill =
    "inline-flex min-h-12 items-center gap-2 rounded-full border border-foreground/30 px-6 font-semibold hover:bg-muted";

  return (
    <section
      id={sectionIds.contact}
      aria-labelledby={headingId}
      className="pb-20 md:pb-28"
    >
      <div className="container-site">
        <SectionHeading
          id={headingId}
          index="05"
          label={nav.contact}
          title={section.title}
          intro={section.intro}
        />
        {contact.email ? (
          <CopyEmail
            email={contact.email}
            copyLabel={ui.copyEmail}
            copiedLabel={ui.emailCopied}
          />
        ) : null}
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <a
            href={contact.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={pill}
          >
            <Icon name="linkedin" className="size-5" />
            {section.linkedinLabel}
            <ExternalLinkNote text={ui.opensInNewTab} />
          </a>
          <a
            href={contact.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={pill}
          >
            <Icon name="github" className="size-5" />
            {section.githubLabel}
            <ExternalLinkNote text={ui.opensInNewTab} />
          </a>
          <ResumeButton resume={content.resume} tone="default" opensInNewTab={ui.opensInNewTab} />
          <FreelancerButton copy={content.freelancer} className={`${pill} justify-center`} />
        </div>
      </div>
    </section>
  );
}
