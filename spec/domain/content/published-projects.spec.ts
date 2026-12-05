import { describe, expect, it } from "vitest";

import { contentPt } from "@/content/pt";
import {
  getPublishedProjects,
  hasVisibleProjects,
} from "@/domain/content/get-portfolio-content";

describe("published projects", () => {
  it("shows the three live projects and FilaFlow", () => {
    expect(hasVisibleProjects(contentPt)).toBe(true);
    expect(getPublishedProjects(contentPt).map((p) => p.name)).toEqual([
      "InseminaAI",
      "InHouseBank",
      "Recorta34",
      "FilaFlow",
    ]);
  });

  it("hides an unpublished project", () => {
    const hidden = {
      ...contentPt,
      projects: contentPt.projects.map((p) => ({ ...p, published: false })),
    };
    expect(hasVisibleProjects(hidden)).toBe(false);
    expect(getPublishedProjects(hidden)).toHaveLength(0);
  });
});
