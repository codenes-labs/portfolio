import { renderToStaticMarkup } from "react-dom/server";
import { createElement } from "react";
import { describe, expect, it } from "vitest";

import { ProjectCard } from "@/components/sections/ProjectCard";
import { contentEn } from "@/content/en";
import { contentPt } from "@/content/pt";

describe("project testing field", () => {
  for (const [locale, content] of [["pt", contentPt], ["en", contentEn]] as const) {
    it(`${locale}: only projects with a public repo say how they are tested`, () => {
      for (const p of content.projects) {
        if (p.name === "FilaFlow") {
          expect(p.testing).toBeUndefined();
        } else {
          expect(p.testing).toBeTruthy();
          expect(p.repoUrl).toMatch(/^https:\/\/github\.com\//);
        }
      }
    });

    it(`${locale}: promises no company tools in the repos`, () => {
      for (const p of content.projects) {
        expect(p.testing ?? "").not.toMatch(/Playwright|Bruno|K6|SonarQube/i);
      }
    });

    it(`${locale}: the card shows the label and the sentence`, () => {
      const p = content.projects.find((x) => x.testing)!;
      const html = renderToStaticMarkup(
        createElement(ProjectCard, { project: p, labels: content.projectsSection, ui: content.ui }),
      );
      expect(html).toContain(content.projectsSection.testingLabel);
      expect(html).toContain(p.testing!.slice(0, 20));
    });
  }
});
