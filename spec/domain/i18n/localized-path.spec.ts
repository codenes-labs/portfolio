import { describe, expect, it } from "vitest";

import { getLocalizedPath } from "@/domain/i18n/localized-path";

describe("localized path", () => {
  it("switches locale on home", () => {
    expect(getLocalizedPath("/pt", "en")).toBe("/en");
    expect(getLocalizedPath("/en", "pt")).toBe("/pt");
  });

  it("preserves nested routes", () => {
    expect(getLocalizedPath("/pt/curriculo", "en")).toBe("/en/curriculo");
  });
});
