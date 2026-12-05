export type Theme = "light" | "dark";

export const THEME_STORAGE_KEY = "theme";

export function parseTheme(value: string | null): Theme | null {
  return value === "light" || value === "dark" ? value : null;
}

export function resolveTheme(stored: string | null, prefersDark: boolean): Theme {
  return parseTheme(stored) ?? (prefersDark ? "dark" : "light");
}
