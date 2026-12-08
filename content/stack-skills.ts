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
    id: "ai",
    label: "Desenvolvimento assistido por IA",
    emphasis: "primary",
    items: [
      skill("Agentes, skills e SDD"),
      skill("Claude Code", "claude"),
      skill("Codex"),
      skill("Cursor", "cursor"),
      skill("Lovable"),
    ],
  },
  {
    id: "languages",
    label: "Linguagens",
    emphasis: "primary",
    items: [
      skill("TypeScript", "typescript"),
      skill("Node.js", "nodedotjs"),
      skill("PHP", "php"),
      skill("Java", "openjdk"),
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
    label: "Qualidade e processos",
    emphasis: "secondary",
    items: [
      skill("Playwright"),
      skill("Bruno (cenários de testes de API)", "bruno"),
      skill("Automação de testes com Python", "python"),
      skill("SonarQube", "sonarqubeserver"),
      skill("SDD"),
    ],
  },
  {
    id: "tools",
    label: "Ferramentas",
    emphasis: "secondary",
    items: [skill("Git", "git"), skill("GitHub", "github")],
  },
];

const byId = (id: string): SkillGroup => {
  const group = stackGroupsPt.find((g) => g.id === id);
  if (!group) {
    throw new Error(`Unknown stack group: ${id}`);
  }
  return group;
};

export const stackGroupsEn: SkillGroup[] = [
  {
    ...byId("ai"),
    label: "AI-assisted development",
    items: [
      skill("Agents, skills, and SDD"),
      ...byId("ai").items.slice(1),
    ],
  },
  {
    ...byId("languages"),
    label: "Languages",
  },
  {
    ...byId("data"),
    label: "Data",
  },
  {
    ...byId("cloud"),
    label: "Cloud and DevOps",
    items: byId("cloud").items.map((item) =>
      item.label === "Contêineres" ? skill("Containers") : item,
    ),
  },
  {
    ...byId("quality"),
    label: "Quality and processes",
    items: [
      skill("Playwright"),
      skill("Bruno (API test scenarios)", "bruno"),
      skill("Test automation with Python", "python"),
      skill("SonarQube", "sonarqubeserver"),
      skill("SDD"),
    ],
  },
  {
    ...byId("tools"),
    label: "Tools",
  },
];
