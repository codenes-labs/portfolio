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

const GITHUB = /^https:\/\/github\.com\/codenes-labs\//;

function assertSharedRules(content: PortfolioContent) {
  expect(content.person.fullName).toBe("Wesley Nunes");
  expect(content.contact.email).toBe("wesleynunes.dev@gmail.com");
  expect(content.contact.linkedinUrl).toBe(
    "https://www.linkedin.com/in/wesleynuneslima/",
  );
  expect(content.contact.githubUrl).toBe("https://github.com/codenes-labs");
  expect(content.person.photoPath).toBe("/nunes.webp");
  expect(content.brand.name).toBe("Nunes");
  expect(content.brand.domain).toBe("codenes.com.br");
  assertPublicBrand(content);

  expect(content.projects.map((p) => p.name)).toEqual([
    "InHouseBank",
    "Recorta34",
    "FilaFlow",
    "InseminaAI",
    "Hello Vitrine",
    "Codenes",
  ]);
  expect(content.projects.every((p) => p.published)).toBe(true);
  const byId = (id: string) => content.projects.find((p) => p.id === id);

  for (const id of ["filaflow", "hellovitrine"]) {
    const project = content.projects.find((p) => p.id.startsWith(id));
    expect(project?.status).toBe("in-development");
    expect(project?.url).toBeNull();
    expect(project?.repoUrl).toBeNull();
  }
  expect(byId("inhousebank")?.url).toBe("https://inhousebank.codenes.com.br");
  expect(byId("inhousebank")?.repoUrl).toMatch(GITHUB);
  expect(byId("recorta34")?.url).toBe("https://recorta34.codenes.com.br");
  expect(byId("inseminaai")?.status).toBe("in-development");
  expect(byId("inseminaai")?.url).toBe("https://inseminaai.codenes.com.br");
  expect(byId("codenes")?.status).toBe("live");
  expect(byId("codenes")?.url).toBe("https://codenes.com.br");

  const labels = content.stack.groups.flatMap((g) => g.items.map((i) => i.label));
  expect(labels).toEqual(expect.arrayContaining(["PHP", "TypeScript"]));
  for (const removed of ["Java", "Codex", "Cursor", "Lovable", "MySQL Workbench"]) {
    expect(labels).not.toContain(removed);
  }
  expect(content.stack.groups.map((g) => g.id)).toEqual([
    "quality",
    "languages",
    "data",
    "cloud",
    "ai",
    "tools",
  ]);
  // No proficiency levels or percentages in the stack.
  const allText = content.stack.groups.flatMap((g) => [
    g.label,
    ...g.items.map((i) => i.label),
  ]);
  expect(allText.join(" ")).not.toMatch(
    /\d+\s*%|avan[cç]ado|expert|senior|advanced|basic|b[aá]sico/i,
  );

  expect(content.footer.makerName).toBe("Codenes");
  expect(content.footer.makerUrl).toBe("https://codenes.com.br");
}

describe("footer", () => {
  it("says made with a heart by Codenes, with the 2027 copyright", () => {
    expect(contentPt.footer.madeWith).toBe("Feito com");
    expect(contentPt.footer.madeBy).toBe("por");
    expect(contentPt.footer.copyright).toBe("© 2027 Portfólio Wesley Nunes");
    expect(contentEn.footer.madeWith).toBe("Made with");
    expect(contentEn.footer.madeBy).toBe("by");
    expect(contentEn.footer.heartLabel).toBe("love");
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
    expect(contentEn.stack.groups.map((g) => g.id)).toEqual(
      contentPt.stack.groups.map((g) => g.id),
    );
    expect(contentEn.experience.details.items).toHaveLength(
      contentPt.experience.details.items.length,
    );
  });

  it("shows all six projects", () => {
    expect(hasVisibleProjects(contentPt)).toBe(true);
    expect(getPublishedProjects(contentPt)).toHaveLength(6);
  });
});

describe("photo asset", () => {
  it("points at the file shipped in public/", async () => {
    const { existsSync } = await import("node:fs");
    expect(existsSync(`public${contentPt.person.photoPath}`)).toBe(true);
  });

  it("ships every project image", async () => {
    const { existsSync } = await import("node:fs");
    for (const project of contentPt.projects) {
      expect(existsSync(`public${project.image}`)).toBe(true);
    }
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

describe("experience", () => {
  for (const [locale, content] of [["pt", contentPt], ["en", contentEn]] as const) {
    it(`${locale}: DBA to QA timeline at Excellent Sistemas in Curitiba`, () => {
      const { experience } = content;
      expect(experience.company).toBe("Excellent Sistemas");
      expect(experience.location).toMatch(/Curitiba/);
      expect(experience.timeline.map((t) => t.role)).toEqual(["DBA", "QA"]);
      expect(experience.timeline.map((t) => t.weight)).toEqual([14, 8]);
      expect(JSON.stringify(content)).not.toMatch(/SI Inform/);
    });

    it(`${locale}: has the seven detail items and the tools that matter`, () => {
      const { details } = content.experience;
      expect(details.items).toHaveLength(7);
      const text = [...details.items.map((i) => i.text), ...content.experience.doItems].join(" ");
      expect(text).toMatch(/Playwright/);
      expect(text).toMatch(/Bruno/);
      expect(text).toMatch(/K6/);
      expect(text).toMatch(/5\.6/);
      expect(text).toMatch(/8\.3/);
      expect(text).toMatch(/Delphi/);
      expect(text).not.toMatch(/SDD|GKE|8\.3\.36/);
    });

    it(`${locale}: education has the certificate link and UNIASSELVI as not completed`, () => {
      const [fullcycle, uni] = content.experience.education;
      expect(fullcycle.title).toMatch(/FullCycle/);
      expect(fullcycle.link?.url).toBe(
        "https://certificados.digitalcollege.com.br/certificate/GT-FORM-2026-0216",
      );
      expect(uni.title).toMatch(/UNIASSELVI|Sistemas|Systems/);
      expect(uni.detail).toBe(
        locale === "pt"
          ? "UNIASSELVI. Início em jul/2024 (incompleto)."
          : "UNIASSELVI. Started Jul 2024 (not completed).",
      );
      expect(JSON.stringify(uni)).not.toMatch(
        /pausad|on hold|conclu|formad|cursando|andamento|previs|trancad|in progress|expected|studying|graduat/i,
      );
    });
  }
});

describe("copy rules", () => {
  for (const [locale, content] of [["pt", contentPt], ["en", contentEn]] as const) {
    it(`${locale}: has no mention of security anywhere`, () => {
      expect(JSON.stringify(content)).not.toMatch(/seguran|security/i);
    });

    it(`${locale}: has no percentage and never says SonarQube is in daily use`, () => {
      const blob = JSON.stringify(content.experience);
      expect(blob).not.toMatch(/\d+\s*%/);
      expect(JSON.stringify(content)).not.toMatch(
        /SonarQube[^"]{0,80}(dia a dia|day to day|daily)|(dia a dia|day to day|daily)[^"]{0,80}SonarQube/i,
      );
    });
  }
});
