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
    "inhousebank",
    "recorta34",
    "inseminaai",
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
    "quality",
    "databases",
    "ai-dev",
    "devops",
  ]);

  const labels = content.stack.groups.flatMap((g) =>
    g.items.map((i) => i.label),
  );
  expect(labels).toEqual(expect.arrayContaining(["PHP", "TypeScript"]));
  for (const removed of ["Java", "Codex", "Cursor", "Lovable", "MySQL Workbench"]) {
    expect(labels).not.toContain(removed);
  }
  const byId = (id: string) =>
    content.stack.groups.find((g) => g.id === id)?.items.map((i) => i.label);
  const pt = contentPt === content;
  expect(content.stack.groups.map((g) => g.id)).toEqual([
    "quality",
    "languages",
    "data",
    "cloud",
    "ai",
    "tools",
  ]);
  expect(content.stack.groups.map((g) => g.emphasis)).toEqual([
    "primary",
    "primary",
    "primary",
    "primary",
    "secondary",
    "secondary",
  ]);
  expect(byId("quality")).toEqual([
    "Playwright",
    "Bruno",
    "Insomnia",
    "K6",
    "Vitest",
    "Swagger",
    "SonarQube",
    pt ? "Automação de testes com Python" : "Test automation with Python",
  ]);
  expect(byId("languages")).toEqual([
    "TypeScript",
    "Node.js",
    "PHP",
    "Delphi",
    "Go",
    "Python",
    "Flutter",
  ]);
  expect(byId("data")).toEqual(["SQL Server", "PostgreSQL", "MySQL", "Firebird"]);
  expect(byId("cloud")).toContain("GitHub Actions");
  expect(byId("ai")).toEqual([
    pt ? "Agentes, skills e SDD" : "Agents, skills, and SDD",
    "Claude Code",
  ]);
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
    expect(getPortfolioContent("pt").person.role).toBe("Analista de QA");
    expect(getPortfolioContent("en").person.role).toBe("QA Analyst");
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
    it(`${locale}: only Excellent Sistemas, QA, with the seven highlights`, () => {
      expect(content.experience.items.map((i) => i.company)).toEqual([
        "Excellent Sistemas",
      ]);
      const item = content.experience.items[0];
      const text = item.highlights.join(" ");
      expect(text).toMatch(/Playwright/);
      expect(text).toMatch(/Bruno/);
      expect(text).toMatch(/K6/);
      expect(text).toMatch(/5\.6/);
      expect(text).toMatch(/8\.3/);
      expect(text).toMatch(/Delphi/);
      expect(text).not.toMatch(/SDD|GKE|8\.3\.36/);
      expect(item.highlights).toHaveLength(7);
      expect(item.role).toBe("QA");
      expect(JSON.stringify(content)).not.toMatch(/SI Inform/);
    });

    it(`${locale}: shows the DBA to QA timeline and that Curitiba is the company's base`, () => {
      const item = content.experience.items[0];
      expect(item.timeline).toMatch(/DBA/);
      expect(item.timeline).toMatch(/QA/);
      expect(item.timeline).toMatch(/2025/);
      expect(item.timeline).toMatch(/2026/);
      expect(item.location).toMatch(/Curitiba/);
      expect(item.locationLabel).toMatch(/Sede|headquarters/i);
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
    it(`${locale}: shows UNIASSELVI with the start date and "not completed"`, () => {
      expect(content.certification.education).toEqual([
        {
          institution: "UNIASSELVI",
          course: expect.any(String),
          period: locale === "pt" ? "Início em jul/2024 (incompleto)" : "Started Jul 2024 (not completed)",
        },
      ]);
      const blob = JSON.stringify(content.certification.education);
      expect(blob).not.toMatch(
        /pausad|on hold|conclu|formad|cursando|andamento|previs|trancad|in progress|expected|studying|graduat/i,
      );
    });
  }
});

describe("brief de ajustes (QA, sem segurança)", () => {
  for (const [locale, content] of [["pt", contentPt], ["en", contentEn]] as const) {
    it(`${locale}: has no mention of security anywhere`, () => {
      expect(JSON.stringify(content)).not.toMatch(/seguran|security/i);
    });

    it(`${locale}: shows the QA role line and three ordered highlights`, () => {
      expect(content.hero.roleLine).toMatch(/QA/);
      expect(content.hero.roleLine).toMatch(/Playwright/);
      expect(content.hero.highlights).toHaveLength(3);
      expect(content.hero.highlights[0]).toMatch(/E2E/);
      expect(content.hero.highlights[2]).toMatch(/IA|AI/);
    });

    it(`${locale}: experience drops "in progress" and has no percentage`, () => {
      const item = content.experience.items[0];
      expect(item.highlights.join(" ")).not.toMatch(/andamento|in progress/i);
      expect(item.highlights.join(" ")).toMatch(/skills/i);
      expect(JSON.stringify(item)).not.toMatch(/\d+\s*%/);
    });

    it(`${locale}: never says SonarQube is in daily use`, () => {
      expect(JSON.stringify(content)).not.toMatch(
        /SonarQube[^"]{0,80}(dia a dia|day to day|daily)|(dia a dia|day to day|daily)[^"]{0,80}SonarQube/i,
      );
    });
  }
});
