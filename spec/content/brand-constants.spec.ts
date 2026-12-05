import { describe, expect, it } from "vitest";

import { codenesBrand } from "@/content/brand-constants";

describe("codenes brand constants", () => {
  it("records the purchased domain", () => {
    expect(codenesBrand.domain).toBe("codenes.com.br");
    expect(codenesBrand.name).toBe("Codenes");
    expect(codenesBrand.portfolioSiteUrl).toMatch(/^https:\/\/portfolio\./);
  });
});
