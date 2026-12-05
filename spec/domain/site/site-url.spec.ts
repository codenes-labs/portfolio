import { describe, expect, it } from "vitest";

import { getSiteUrl, normalizeSiteUrl } from "@/domain/site/site-url";

describe("site url", () => {
  it("strips trailing slashes", () => {
    expect(normalizeSiteUrl("https://example.com/")).toBe("https://example.com");
    expect(normalizeSiteUrl("https://example.com")).toBe("https://example.com");
  });

  it("uses env url when provided", () => {
    expect(getSiteUrl("https://wesley.dev/")).toBe("https://wesley.dev");
  });

  it("falls back to localhost in development", () => {
    expect(getSiteUrl()).toBe("http://localhost:3000");
  });

  it("rejects the Codeness typosquat host", () => {
    expect(() => getSiteUrl("https://codeness.com.br")).toThrow(/codeness/i);
    expect(() => getSiteUrl("https://portfolio.codeness.com.br/")).toThrow(
      /codeness/i,
    );
    expect(getSiteUrl("https://portfolio.codenes.com.br/")).toBe(
      "https://portfolio.codenes.com.br",
    );
  });
});
