"use client";

import { useSyncExternalStore } from "react";

import { Icon } from "@/components/ui/Icon";
import { THEME_STORAGE_KEY, type Theme } from "@/domain/theme/theme";

type ThemeToggleProps = {
  switchToDark: string;
  switchToLight: string;
};

function subscribe(onChange: () => void): () => void {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["class"],
  });
  return () => observer.disconnect();
}

const getSnapshot = (): Theme =>
  document.documentElement.classList.contains("dark") ? "dark" : "light";

const getServerSnapshot = (): Theme => "light";

export function ThemeToggle({ switchToDark, switchToLight }: ThemeToggleProps) {
  const theme = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const isDark = theme === "dark";

  function toggle() {
    const next: Theme = isDark ? "light" : "dark";
    document.documentElement.classList.toggle("dark", next === "dark");
    try {
      localStorage.setItem(THEME_STORAGE_KEY, next);
    } catch {
      /* storage blocked: the choice still applies to this visit */
    }
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={isDark}
      aria-label={isDark ? switchToLight : switchToDark}
      suppressHydrationWarning
      className="inline-flex size-11 items-center justify-center rounded-full border border-border text-foreground transition-colors hover:bg-muted"
    >
      <Icon name={isDark ? "sun" : "moon"} />
    </button>
  );
}
