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
  pt: { home: "Wesley Nunes — Engenheiro de IA · Codenes" },
  en: { home: "Wesley Nunes — AI Engineer · Codenes" },
};

const descriptions: Record<Locale, Record<PageKey, string>> = {
  pt: {
    home:
      "Portfólio de Wesley Nunes, Engenheiro de IA. Banco de dados, qualidade, segurança, DevOps e desenvolvimento com IA, com projetos no ar.",
  },
  en: {
    home:
      "Portfolio of Wesley Nunes, AI Engineer. Databases, quality, security, DevOps, and AI-assisted development, with live projects.",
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
