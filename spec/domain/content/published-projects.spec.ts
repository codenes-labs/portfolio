import { describe, expect, it } from "vitest";

import { contentPt } from "@/content/pt";
import {
  getPublishedProjects,
  hasVisibleProjects,
} from "@/domain/content/get-portfolio-content";

describe("published projects", () => {
  it("lists the six projects in order", () => {
    expect(hasVisibleProjects(contentPt)).toBe(true);
    expect(getPublishedProjects(contentPt).map((p) => p.name)).toEqual([
      "InHouseBank",
      "Recorta34",
      "FilaFlow",
      "InseminaAI",
      "Hello Vitrine",
      "Codenes",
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
