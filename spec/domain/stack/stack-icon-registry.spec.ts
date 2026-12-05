import { describe, expect, it } from "vitest";

import { inUseSkills, buildingSkillsPt } from "@/content/stack-skills";
import { getStackIcon } from "@/domain/stack/stack-icon-registry";

describe("stack icon registry", () => {
  it("resolves known slugs", () => {
    expect(getStackIcon("docker")?.title).toBe("Docker");
    expect(getStackIcon("php")?.path).toBeTruthy();
  });

  it("returns undefined for unknown slugs", () => {
    expect(getStackIcon("not-a-real-icon")).toBeUndefined();
  });

  it("has an icon for every slug used in the stack", () => {
    for (const item of [...inUseSkills, ...buildingSkillsPt]) {
      if (item.iconSlug) {
        expect(getStackIcon(item.iconSlug), item.label).toBeDefined();
      }
    }
  });
});
