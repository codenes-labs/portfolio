import type { Locale } from "@/domain/i18n/locale";
import { pathForLocale } from "@/domain/metadata/page-metadata";

export function getPublicPathnames(locale: Locale): string[] {
  return [pathForLocale(locale, "/")];
}
