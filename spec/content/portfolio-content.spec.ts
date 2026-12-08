import { describe, expect, it } from "vitest";

import { contentEn } from "@/content/en";
import { contentPt } from "@/content/pt";
import type { PortfolioContent } from "@/content/types";
import { assertPublicBrand } from "@/domain/brand/assert-public-brand";
import {
  getPortfolioContent,
  getPublishedProjects,
  hasVisibleProjects,
} from "@/domain/content/get-portfolio-content";

const LIVE_PROJECTS = [
  ["inseminaai", "https://inseminaai.codenes.com.br"],
  ["inhousebank", "https://inhousebank.codenes.com.br"],
  ["recorta34", "https://recorta34.codenes.com.br"],
] as const;

function assertSharedRules(content: PortfolioContent) {
  expect(content.person.fullName).toBe("Wesley Nunes");
  expect(content.contact.email).toBe("wesleynunes.dev@gmail.com");
  expect(content.contact.linkedinUrl).toBe(
    "https://www.linkedin.com/in/wesleynuneslima/",
  );
  expect(content.contact.githubUrl).toBe("https://github.com/codenes-labs");
  expect(content.contact.repositoriesUrl).toBe(
    "https://github.com/orgs/codenes-labs/repositories",
  );
  expect(content.person.photoPath).toBe("/nunes.webp");
  expect(content.brand.name).toBe("Codenes");
  expect(content.brand.domain).toBe("codenes.com.br");
  assertPublicBrand(content);

  expect(content.projects.map((p) => p.id)).toEqual([
    "inseminaai",
    "inhousebank",
    "recorta34",
    "filaflow",
  ]);
  expect(content.projects.every((p) => p.published)).toBe(true);
  for (const [id, url] of LIVE_PROJECTS) {
    const project = content.projects.find((p) => p.id === id);
    expect(project?.status).toBe(id === "inseminaai" ? "in-development" : "live");
    expect(project?.url).toBe(url);
    expect(project?.repoUrl).toMatch(/^https:\/\/github\.com\/codenes-labs\//);
    expect(project?.summary.length).toBeGreaterThan(0);
  }
  const filaflow = content.projects.find((p) => p.id === "filaflow");
  expect(filaflow?.status).toBe("in-development");
  expect(filaflow?.url).toBeNull();
  expect(filaflow?.repoUrl).toBeNull();

  expect(content.differentiators.items.map((d) => d.id)).toEqual([
    "ai-dev",
    "databases",
    "quality",
    "devops",
  ]);

  const labels = content.stack.groups.flatMap((g) =>
    g.items.map((i) => i.label),
  );
  expect(labels).toEqual(expect.arrayContaining(["PHP", "TypeScript", "Java"]));
  const byId = (id: string) =>
    content.stack.groups.find((g) => g.id === id)?.items.map((i) => i.label);
  expect(byId("languages")).toEqual(
    expect.arrayContaining(["TypeScript", "Node.js", "PHP", "Java", "Go", "Python", "Flutter", "Delphi"]),
  );
  expect(byId("data")?.[0]).toBe("PostgreSQL");
  expect(byId("data")).toEqual(
    expect.arrayContaining(["MySQL", "Firebird", "MySQL Workbench"]),
  );
  expect(byId("ai")).toEqual([
    contentPt === content ? "Agentes, skills e SDD" : "Agents, skills, and SDD",
    "Claude Code",
    "Codex",
    "Cursor",
    "Lovable",
  ]);
  expect(content.stack.groups[0].id).toBe("ai");
  expect(byId("quality")).toEqual(expect.arrayContaining(["SonarQube", "SDD"]));
  expect(byId("quality")?.at(-1)).toBe("SDD");
  expect(byId("languages")).toContain("Java");
  expect(content.stack.groups.map((g) => g.id)).not.toContain("building");
  for (const removed of ["Kanban", "AnyDesk", "Excel", "Bitvise"]) {
    expect(labels.join(" ")).not.toContain(removed);
  }
  // No proficiency levels or percentages in the stack.
  const allText = content.stack.groups.flatMap((g) => [g.label, ...g.items.map((i) => i.label)]);
  expect(allText.join(" ")).not.toMatch(/d+s*%|avan[cç]ado|expert|senior|advanced|basic|b[aá]sico/i);

  expect(content.certification.name).toMatch(/FullCycle/);
  expect(content.certification.issuer).toMatch(/IEL/);
  expect(content.certification.modules).toHaveLength(4);
}

describe("footer", () => {
  it("says made with a heart, with a screen reader label", () => {
    expect(contentPt.footer.brandBlurb).toBe("Portfólio de Wesley Nunes.");
    expect(contentPt.footer.madeWith).toBe("Feito com");
    expect(contentPt.footer.heartLabel).toBe("amor");
    expect(contentPt.footer.madeWithTail).toBe("e muito café");
    expect(contentEn.footer.madeWith).toBe("Made with");
    expect(contentEn.footer.heartLabel).toBe("love");
    expect(contentEn.footer.madeWithTail).toBe("and plenty of coffee");
  });
});

describe("portfolio content", () => {
  it("loads content by locale", () => {
    expect(getPortfolioContent("pt").person.role).toBe("Engenheiro de IA");
    expect(getPortfolioContent("en").person.role).toBe("AI Engineer");
  });

  it("keeps pt public facts", () => {
    assertSharedRules(contentPt);
  });

  it("keeps en public facts aligned with pt structure", () => {
    assertSharedRules(contentEn);
    expect(contentEn.projects.map((p) => p.url)).toEqual(
      contentPt.projects.map((p) => p.url),
    );
    expect(contentEn.differentiators.items).toHaveLength(
      contentPt.differentiators.items.length,
    );
    expect(contentEn.stack.groups.map((g) => g.id)).toEqual(
      contentPt.stack.groups.map((g) => g.id),
    );
    expect(contentEn.certification.modules).toHaveLength(
      contentPt.certification.modules.length,
    );
  });

  it("shows all four projects", () => {
    expect(hasVisibleProjects(contentPt)).toBe(true);
    expect(getPublishedProjects(contentPt)).toHaveLength(4);
  });
});

describe("photo asset", () => {
  it("points at the file shipped in public/", async () => {
    const { existsSync } = await import("node:fs");
    expect(existsSync(`public${contentPt.person.photoPath}`)).toBe(true);
  });

  it("has one resume PDF per locale in public/", async () => {
    const { readdirSync } = await import("node:fs");
    const pdfs = readdirSync("public").filter((f) => /\.pdf$/i.test(f));
    expect(contentPt.resume.fileName).not.toBe(contentEn.resume.fileName);
    expect(pdfs.sort()).toEqual(
      [contentPt.resume.fileName, contentEn.resume.fileName].sort(),
    );
  });
});

describe("experience and work style", () => {
  for (const [locale, content] of [["pt", contentPt], ["en", contentEn]] as const) {
    it(`${locale}: only Excellent Sistemas, with the four highlights`, () => {
      expect(content.experience.items.map((i) => i.company)).toEqual([
        "Excellent Sistemas",
      ]);
      const text = content.experience.items[0].highlights.join(" ");
      expect(text).toMatch(/SDD/);
      expect(text).toMatch(/5\.6/);
      expect(text).toMatch(/8\.3\.36/);
      expect(text).toMatch(/CI\/CD/);
      expect(content.experience.items[0].highlights).toHaveLength(4);
      expect(JSON.stringify(content)).not.toMatch(/SI Inform/);
    });

    it(`${locale}: describes how the owner works, without numbers`, () => {
      const { work } = content.differentiators;
      expect(work.items).toHaveLength(2);
      expect(work.items.map((i) => `${i.title} ${i.description}`).join(" ")).not.toMatch(/\d/);
    });
  }
});

describe("education", () => {
  for (const [locale, content] of [["pt", contentPt], ["en", contentEn]] as const) {
    it(`${locale}: shows UNIASSELVI with its period and no status`, () => {
      expect(content.certification.education).toEqual([
        {
          institution: "UNIASSELVI",
          course: expect.any(String),
          period: locale === "pt" ? "Jul/2024 – Dez/2026" : "Jul 2024 – Dec 2026",
        },
      ]);
      const blob = JSON.stringify(content.certification.education);
      expect(blob).not.toMatch(
        /pausad|on hold|conclu|formad|cursando|andamento|previs|trancad|in progress|expected|studying|graduat|complet/i,
      );
    });
  }
});

describe("brief de ajustes (IA, sem segurança)", () => {
  for (const [locale, content] of [["pt", contentPt], ["en", contentEn]] as const) {
    it(`${locale}: has no mention of security anywhere`, () => {
      expect(JSON.stringify(content)).not.toMatch(/seguran|security/i);
    });

    it(`${locale}: shows the AI role line and three ordered highlights`, () => {
      expect(content.hero.roleLine).toMatch(/Engenharia de IA|AI Engineering/);
      expect(content.hero.highlights).toHaveLength(3);
      expect(content.hero.highlights[0]).toMatch(/SDD/);
      expect(content.hero.highlights[1]).toMatch(/DevOps/);
    });

    it(`${locale}: experience is short, mentions skills and drops "in progress"`, () => {
      const item = content.experience.items[0];
      expect(item.highlights.join(" ")).not.toMatch(/andamento|in progress/i);
      expect(item.highlights.join(" ")).toMatch(/skills/i);
      expect(item.role).toMatch(/DBA/);
      expect(JSON.stringify(item)).not.toMatch(/\d+\s*%/);
    });
  }
});
