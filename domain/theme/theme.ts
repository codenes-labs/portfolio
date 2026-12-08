export type Theme = "light" | "dark";

export const THEME_STORAGE_KEY = "theme";

export function parseTheme(value: string | null): Theme | null {
  return value === "light" || value === "dark" ? value : null;
}

export function resolveTheme(stored: string | null, prefersDark: boolean): Theme {
  return parseTheme(stored) ?? (prefersDark ? "dark" : "light");
}

/** sessionStorage key used to carry the scroll position across a language switch. */
export const SCROLL_STORAGE_KEY = "scroll-before-locale-switch";

export function parseScrollPosition(value: string | null): number | null {
  if (value === null) {
    return null;
  }
  const parsed = Number(value);
  return Number.isFinite(parsed) && parsed >= 0 ? parsed : null;
}

/**
 * A page reload (F5) opens at the top. Language switches carry their own saved
 * position, and a link with #anchor keeps the anchor.
 */
export function shouldResetScrollOnLoad(
  navigationType: string | undefined,
  hasSavedPosition: boolean,
  hash: string,
): boolean {
  return navigationType === "reload" && !hasSavedPosition && hash === "";
}
