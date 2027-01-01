import type { ResumeContent } from "@/content/types";
import { findResume } from "@/delivery/next/find-resume";
import { formatFileSize } from "@/domain/resume/file-size";

type ResumeButtonProps = {
  resume: ResumeContent;
  opensInNewTab: string;
  className?: string;
  /** Visible text; defaults to the "view resume" label. */
  label?: string;
};

/** Renders nothing until the PDF of the page language is in public/. */
export function ResumeButton({
  resume,
  opensInNewTab,
  className = "lk",
  label,
}: ResumeButtonProps) {
  const file = findResume(resume.fileName);
  if (!file) {
    return null;
  }

  return (
    <a
      href={file.href}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
    >
      {label ?? resume.viewLabel}
      <span className="sr">
        {" "}
        (PDF, {formatFileSize(file.bytes)}) {opensInNewTab}
      </span>
    </a>
  );
}
