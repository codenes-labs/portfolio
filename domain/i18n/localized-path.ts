import type { Locale } from "@/domain/i18n/locale";
import { isLocale } from "@/domain/i18n/locale";

export function getLocalizedPath(pathname: string, targetLocale: Locale): string {
  const segments = pathname.split("/").filter(Boolean);
  const rest =
    segments.length > 0 && isLocale(segments[0]) ? segments.slice(1) : segments;

  if (rest.length === 0) {
    return `/${targetLocale}`;
  }

  return `/${targetLocale}/${rest.join("/")}`;
}
