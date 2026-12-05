import type { SkillGroup, StackSkill } from "@/content/types";

const skill = (label: string, iconSlug: string | null = null): StackSkill => ({
  label,
  iconSlug,
});

/**
 * Tools and technologies in current use, as listed by the owner.
 * No proficiency level is ever declared. PostgreSQL comes first in its group
 * only because it is used most often.
 */
export const stackGroupsPt: SkillGroup[] = [
  {
    id: "languages",
    label: "Linguagens",
    emphasis: "primary",
    items: [
      skill("TypeScript", "typescript"),
      skill("Node.js", "nodedotjs"),
      skill("PHP", "php"),
      skill("Go", "go"),
      skill("Python", "python"),
      skill("Flutter", "flutter"),
      skill("Delphi", "delphi"),
    ],
  },
  {
    id: "data",
    label: "Dados",
    emphasis: "primary",
    items: [
      skill("PostgreSQL", "postgresql"),
      skill("MySQL", "mysql"),
      skill("Firebird"),
      skill("MySQL Workbench"),
    ],
  },
  {
    id: "ai",
    label: "IA e desenvolvimento assistido",
    emphasis: "primary",
    items: [
      skill("Inteligências artificiais"),
      skill("Claude Code", "claude"),
      skill("Codex"),
      skill("Cursor", "cursor"),
      skill("Lovable"),
      skill("SDD"),
    ],
  },
  {
    id: "cloud",
    label: "Cloud e DevOps",
    emphasis: "primary",
    items: [
      skill("GCP", "googlecloud"),
      skill("Docker", "docker"),
      skill("Contêineres"),
      skill("Kubernetes", "kubernetes"),
      skill("Linux", "linux"),
    ],
  },
  {
    id: "quality",
    label: "Qualidade e testes",
    emphasis: "secondary",
    items: [
      skill("Playwright"),
      skill("Bruno (cenários de testes de API)", "bruno"),
      skill("Automação de testes com Python", "python"),
      skill("SonarQube", "sonarqubeserver"),
    ],
  },
  {
    id: "tools",
    label: "Ferramentas",
    emphasis: "secondary",
    items: [
      skill("Git", "git"),
      skill("GitHub", "github"),
      skill("Kanban"),
      skill("Bitvise (acesso às VMs)"),
      skill("AnyDesk", "anydesk"),
      skill("Excel"),
    ],
  },
  {
    id: "building",
    label: "Incorporando",
    emphasis: "secondary",
    items: [skill("Java", "openjdk")],
  },
];

export const stackGroupsEn: SkillGroup[] = [
  {
    ...stackGroupsPt[0],
    label: "Languages",
  },
  {
    ...stackGroupsPt[1],
    label: "Data",
  },
  {
    ...stackGroupsPt[2],
    label: "AI and assisted development",
    items: [
      skill("Artificial intelligence"),
      ...stackGroupsPt[2].items.slice(1),
    ],
  },
  {
    ...stackGroupsPt[3],
    label: "Cloud and DevOps",
    items: stackGroupsPt[3].items.map((item) =>
      item.label === "Contêineres" ? skill("Containers") : item,
    ),
  },
  {
    ...stackGroupsPt[4],
    label: "Quality and testing",
    items: [
      skill("Playwright"),
      skill("Bruno (API test scenarios)", "bruno"),
      skill("Test automation with Python", "python"),
      skill("SonarQube", "sonarqubeserver"),
    ],
  },
  {
    ...stackGroupsPt[5],
    label: "Tools",
    items: stackGroupsPt[5].items.map((item) =>
      item.label === "Bitvise (acesso às VMs)"
        ? skill("Bitvise (VM access)")
        : item,
    ),
  },
  {
    ...stackGroupsPt[6],
    label: "Learning",
  },
];
