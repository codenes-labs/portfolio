import { describe, expect, it } from "vitest";

import { stackGroupsEn, stackGroupsPt } from "@/content/stack-skills";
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
    for (const item of [...stackGroupsPt, ...stackGroupsEn].flatMap((g) => g.items)) {
      if (item.iconSlug) {
        expect(getStackIcon(item.iconSlug), item.label).toBeDefined();
      }
    }
  });
});
