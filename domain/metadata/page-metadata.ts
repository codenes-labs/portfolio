import {
  type Locale,
  localeToHrefLang,
  locales,
} from "@/domain/i18n/locale";

export type PageKey = "home";

export type PageMetadataSpec = {
  title: string;
  description: string;
  canonicalPath: string;
  languages: Record<string, string>;
};

const titles: Record<Locale, Record<PageKey, string>> = {
  pt: { home: "Wesley Nunes — Portfólio · Codenes" },
  en: { home: "Wesley Nunes — Portfolio · Codenes" },
};

const descriptions: Record<Locale, Record<PageKey, string>> = {
  pt: {
    home:
      "Portfólio de Wesley Nunes, Analista de QA. Testes manuais, automação E2E com Playwright, testes de API e de carga.",
  },
  en: {
    home:
      "Portfolio of Wesley Nunes, QA Analyst. Manual testing, E2E automation with Playwright, API and load testing.",
  },
};

export function pathForLocale(locale: Locale, pathname: string): string {
  const suffix = pathname === "/" ? "" : pathname;
  return `/${locale}${suffix}`;
}

export function buildPageMetadataSpec(
  locale: Locale,
  page: PageKey,
  pathname: string = "/",
): PageMetadataSpec {
  return {
    title: titles[locale][page],
    description: descriptions[locale][page],
    canonicalPath: pathForLocale(locale, pathname),
    languages: languageMap(pathname),
  };
}

function languageMap(pathname: string): Record<string, string> {
  const languages = Object.fromEntries(
    locales.map((loc) => [
      localeToHrefLang(loc),
      pathForLocale(loc, pathname),
    ]),
  );
  languages["x-default"] = pathForLocale("pt", pathname);
  return languages;
}
