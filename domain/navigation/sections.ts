export const sectionIds = {
  about: "about",
  experience: "experience",
  stack: "stack",
  projects: "projects",
  certification: "certification",
  contact: "contact",
} as const;

export type SectionId = (typeof sectionIds)[keyof typeof sectionIds];

export function sectionHref(locale: string, section: SectionId): string {
  return `/${locale}#${section}`;
}
