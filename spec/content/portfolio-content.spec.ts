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
    expect(project?.status).toBe("live");
    expect(project?.url).toBe(url);
    expect(project?.repoUrl).toMatch(/^https:\/\/github\.com\/codenes-labs\//);
    expect(project?.summary.length).toBeGreaterThan(0);
  }
  const filaflow = content.projects.find((p) => p.id === "filaflow");
  expect(filaflow?.status).toBe("in-development");
  expect(filaflow?.url).toBeNull();
  expect(filaflow?.repoUrl).toBeNull();

  expect(content.differentiators.items.map((d) => d.id)).toEqual([
    "databases",
    "quality",
    "security",
    "devops",
    "ai-dev",
  ]);

  const labels = content.stack.groups.flatMap((g) =>
    g.items.map((i) => i.label),
  );
  expect(labels).toEqual(expect.arrayContaining(["PHP", "TypeScript", "Java"]));
  const inUse = content.stack.groups.find((g) => g.id === "in-use");
  expect(inUse?.items.map((i) => i.label)).toEqual(["PHP", "TypeScript"]);

  expect(content.certification.name).toMatch(/FullCycle/);
  expect(content.certification.issuer).toMatch(/IEL/);
  expect(content.certification.modules).toHaveLength(4);
}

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

  it("does not ship the certificate PDF in public/", async () => {
    const { readdirSync } = await import("node:fs");
    expect(readdirSync("public").some((f) => /\.pdf$/i.test(f))).toBe(false);
  });
});
