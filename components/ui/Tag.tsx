import type { ReactNode } from "react";

export function Tag({
  children,
  tone = "default",
}: {
  children: ReactNode;
  tone?: "default" | "ink";
}) {
  const toneClass =
    tone === "ink"
      ? "border-white/15 text-ink-foreground"
      : "border-border bg-card text-foreground";
  return (
    <span
      className={`inline-flex items-center rounded-lg border px-2.5 py-1 font-mono text-xs ${toneClass}`}
    >
      {children}
    </span>
  );
}
