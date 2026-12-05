import { Icon } from "@/components/ui/Icon";
import type { ResumeContent } from "@/content/types";
import { findResume } from "@/delivery/next/find-resume";
import { formatFileSize } from "@/domain/resume/file-size";

type ResumeButtonProps = {
  resume: ResumeContent;
  tone: "ink" | "default";
  opensInNewTab: string;
};

/** Renders nothing until the phone-free PDF is added to public/. */
export function ResumeButton({ resume, tone, opensInNewTab }: ResumeButtonProps) {
  const file = findResume(resume.fileName);
  if (!file) {
    return null;
  }

  const size = formatFileSize(file.bytes);
  const base =
    "inline-flex min-h-12 items-center justify-center gap-2 rounded-full border px-6 font-semibold";
  const toneClass =
    tone === "ink"
      ? "border-white/30 text-ink-foreground hover:bg-white/10"
      : "border-foreground/30 hover:bg-muted";

  return (
    <span className="flex flex-col gap-2 sm:flex-row">
      <a
        href={file.href}
        target="_blank"
        rel="noopener noreferrer"
        className={`${base} ${toneClass}`}
      >
        {resume.viewLabel}
        <span className="sr-only">
          {" "}
          (PDF, {size}) {opensInNewTab}
        </span>
      </a>
      <a
        href={file.href}
        download
        aria-label={`${resume.downloadLabel} (PDF, ${size})`}
        className={`${base} ${toneClass}`}
      >
        <Icon name="download" className="size-4" />
        <span aria-hidden="true">{resume.downloadLabel}</span>
      </a>
    </span>
  );
}
