"use client";

import { useState } from "react";

import { Icon } from "@/components/ui/Icon";

type CopyEmailProps = {
  email: string;
  copyLabel: string;
  copiedLabel: string;
};

export function CopyEmail({ email, copyLabel, copiedLabel }: CopyEmailProps) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard blocked: the mailto link still works */
    }
  }

  return (
    <div className="flex flex-wrap items-center gap-3">
      <a
        href={`mailto:${email}`}
        className="font-mono text-lg break-all underline-offset-4 hover:underline md:text-2xl"
      >
        {email}
      </a>
      <button
        type="button"
        onClick={copy}
        className="inline-flex min-h-11 items-center gap-2 rounded-full border border-border px-4 text-sm font-semibold hover:bg-muted"
      >
        <Icon name={copied ? "check" : "copy"} className="size-4" />
        {copyLabel}
      </button>
      <span role="status" aria-live="polite" className="text-sm text-label">
        {copied ? copiedLabel : ""}
      </span>
    </div>
  );
}
