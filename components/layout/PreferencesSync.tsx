"use client";

import { useLayoutEffect } from "react";

import {
  SCROLL_STORAGE_KEY,
  THEME_STORAGE_KEY,
  parseScrollPosition,
  resolveTheme,
  shouldResetScrollOnLoad,
} from "@/domain/theme/theme";

/**
 * Switching language remounts the whole <html> subtree, which drops the theme
 * attribute and resets the scroll. This runs on every mount: it reapplies the
 * saved theme and restores the position saved by the language switcher.
 */
export function PreferencesSync() {
  useLayoutEffect(() => {
    try {
      document.documentElement.dataset.theme = resolveTheme(
        localStorage.getItem(THEME_STORAGE_KEY),
        matchMedia("(prefers-color-scheme: dark)").matches,
      );
    } catch {
      /* storage blocked: keep the attribute set by the inline script */
    }

    try {
      const saved = parseScrollPosition(sessionStorage.getItem(SCROLL_STORAGE_KEY));
      if (saved !== null) {
        sessionStorage.removeItem(SCROLL_STORAGE_KEY);
        window.scrollTo({ top: saved, behavior: "instant" });
      }
      const navigation = performance.getEntriesByType("navigation")[0] as
        | PerformanceNavigationTiming
        | undefined;
      if (shouldResetScrollOnLoad(navigation?.type, saved !== null, location.hash)) {
        // The browser restores the old position after load, so reset it again then.
        const toTop = () => window.scrollTo({ top: 0, behavior: "instant" });
        toTop();
        window.addEventListener("load", toTop, { once: true });
      }
    } catch {
      /* storage blocked: stay where the browser puts us */
    }
  }, []);

  return null;
}
