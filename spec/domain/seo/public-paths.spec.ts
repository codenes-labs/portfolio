import { describe, expect, it } from "vitest";

import { getPublicPathnames } from "@/domain/seo/public-paths";

describe("public paths", () => {
  it("lists only the locale home, with no services or resume routes", () => {
    expect(getPublicPathnames("pt")).toEqual(["/pt"]);
    expect(getPublicPathnames("en")).toEqual(["/en"]);
  });
});
