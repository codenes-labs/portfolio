import type { ResumeContent } from "@/content/types";
import { findResume } from "@/delivery/next/find-resume";
import { formatFileSize } from "@/domain/resume/file-size";

type ResumeButtonProps = {
  resume: ResumeContent;
  tone: "ink" | "default";
  opensInNewTab: string;
};

/** Renders nothing until the PDF of the page language is in public/. */
export function ResumeButton({ resume, tone, opensInNewTab }: ResumeButtonProps) {
  const file = findResume(resume.fileName);
  if (!file) {
    return null;
  }

  const size = formatFileSize(file.bytes);
  const toneClass =
    tone === "ink"
      ? "border-white/30 text-ink-foreground hover:bg-white/10"
      : "border-foreground/30 hover:bg-muted";

  return (
    <a
      href={file.href}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-full border px-6 font-semibold ${toneClass}`}
    >
      {resume.viewLabel}
      <span className="sr-only">
        {" "}
        (PDF, {size}) {opensInNewTab}
      </span>
    </a>
  );
}
