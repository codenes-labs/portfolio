export const sectionIds = {
  home: "inicio",
  experience: "experience",
  projects: "projects",
  contact: "contact",
} as const;

export type SectionId = (typeof sectionIds)[keyof typeof sectionIds];

export function sectionHref(locale: string, section: SectionId): string {
  return `/${locale}#${section}`;
}
