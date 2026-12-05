import type { StackSkill } from "@/content/types";

const skill = (label: string, iconSlug: string | null): StackSkill => ({
  label,
  iconSlug,
});

/** Languages in current use. */
export const inUseSkills: StackSkill[] = [
  skill("PHP", "php"),
  skill("TypeScript", "typescript"),
];

/** To be added; no proficiency level is declared. */
export const buildingSkillsPt: StackSkill[] = [
  skill("Java", "openjdk"),
  skill("Ferramentas de IA", null),
];

export const buildingSkillsEn: StackSkill[] = [
  skill("Java", "openjdk"),
  skill("AI tooling", null),
];

/** Work areas from the current job; no tool list, no levels. */
export const practiceAreasPt: StackSkill[] = [
  skill("Bancos de dados", null),
  skill("Qualidade e testes", null),
  skill("Segurança", null),
  skill("DevOps e automação", null),
];

export const practiceAreasEn: StackSkill[] = [
  skill("Databases", null),
  skill("Quality and testing", null),
  skill("Security", null),
  skill("DevOps and automation", null),
];
