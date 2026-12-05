import { contentEn } from "@/content/en";
import { contentPt } from "@/content/pt";
import type { PortfolioContent, ProjectItem } from "@/content/types";
import type { Locale } from "@/domain/i18n/locale";

const byLocale: Record<Locale, PortfolioContent> = {
  pt: contentPt,
  en: contentEn,
};

export function getPortfolioContent(locale: Locale): PortfolioContent {
  return byLocale[locale];
}

export function getPublishedProjects(content: PortfolioContent): ProjectItem[] {
  return content.projects.filter((project) => project.published);
}

export function hasVisibleProjects(content: PortfolioContent): boolean {
  return getPublishedProjects(content).length > 0;
}
