"use client";

import { useState } from "react";

type CopyEmailProps = {
  email: string;
  copyLabel: string;
  copiedLabel: string;
};

export function CopyEmail({ email, copyLabel, copiedLabel }: CopyEmailProps) {
  const [copied, setCopied] = useState(false);
  const [local, domain] = email.split("@");

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      /* clipboard blocked: the mailto link still works */
    }
  }

  return (
    <div className="mail">
      <a href={`mailto:${email}`}>
        {local}
        <wbr />@{domain}
      </a>
      <button type="button" className="bt" onClick={copy}>
        {copied ? copiedLabel : copyLabel}
      </button>
      <span role="status" className="sr">
        {copied ? copiedLabel : ""}
      </span>
    </div>
  );
}
