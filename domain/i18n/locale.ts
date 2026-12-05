export const locales = ["pt", "en"] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "pt";

export function isLocale(value: string): value is Locale {
  return locales.includes(value as Locale);
}

export function localeToHtmlLang(locale: Locale): string {
  return locale === "pt" ? "pt-BR" : "en";
}

export function localeToHrefLang(locale: Locale): string {
  return locale === "pt" ? "pt-BR" : "en";
}
