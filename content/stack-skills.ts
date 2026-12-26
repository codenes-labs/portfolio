import type { SkillGroup, StackSkill } from "@/content/types";

const skill = (label: string, iconSlug: string | null = null): StackSkill => ({
  label,
  iconSlug,
});

/**
 * Tools and technologies listed by the owner, quality first. No proficiency
 * level is ever declared. SonarQube was set up by the owner and is not in
 * daily use, so no text here may say so.
 */
export const stackGroupsPt: SkillGroup[] = [
  {
    id: "quality",
    label: "Testes e qualidade",
    emphasis: "primary",
    items: [
      skill("Playwright"),
      skill("Bruno", "bruno"),
      skill("Insomnia"),
      skill("K6", "k6"),
      skill("Vitest", "vitest"),
      skill("Swagger"),
      skill("SonarQube", "sonarqubeserver"),
      skill("Automação de testes com Python", "python"),
    ],
  },
  {
    id: "languages",
    label: "Tecnologias dos projetos que testo",
    emphasis: "primary",
    items: [
      skill("TypeScript", "typescript"),
      skill("Node.js", "nodedotjs"),
      skill("PHP", "php"),
      skill("Delphi", "delphi"),
      skill("Go", "go"),
      skill("Python", "python"),
      skill("Flutter", "flutter"),
    ],
  },
  {
    id: "data",
    label: "Dados",
    emphasis: "primary",
    items: [
      skill("SQL Server"),
      skill("PostgreSQL", "postgresql"),
      skill("MySQL", "mysql"),
      skill("Firebird"),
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
      skill("GitHub Actions", "githubactions"),
    ],
  },
  {
    id: "ai",
    label: "Desenvolvimento assistido por IA",
    emphasis: "secondary",
    items: [skill("Agentes, skills e SDD"), skill("Claude Code", "claude")],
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
    ...byId("quality"),
    label: "Testing and quality",
    items: [
      skill("Playwright"),
      skill("Bruno", "bruno"),
      skill("Insomnia"),
      skill("K6", "k6"),
      skill("Vitest", "vitest"),
      skill("Swagger"),
      skill("SonarQube", "sonarqubeserver"),
      skill("Test automation with Python", "python"),
    ],
  },
  {
    ...byId("languages"),
    label: "Technologies in the projects I test",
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
    ...byId("ai"),
    label: "AI-assisted development",
    items: [skill("Agents, skills, and SDD"), ...byId("ai").items.slice(1)],
  },
  {
    ...byId("tools"),
    label: "Tools",
  },
];
