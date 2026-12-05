import { describe, expect, it } from "vitest";

import { contentEn } from "@/content/en";
import { contentPt } from "@/content/pt";
import type { PortfolioContent } from "@/content/types";
import { assertPublicBrand } from "@/domain/brand/assert-public-brand";

function withBrandTypo(content: PortfolioContent): PortfolioContent {
  return {
    ...content,
    footer: {
      ...content.footer,
      copyright: "© 2026 Codeness. All rights reserved.",
    },
  };
}

function withWrongDomain(content: PortfolioContent): PortfolioContent {
  return {
    ...content,
    brand: {
      ...content.brand,
      domain: "codeness.com.br",
      portfolioSiteUrl: "https://portfolio.codeness.com.br",
    },
  };
}

describe("assertPublicBrand", () => {
  it("accepts live pt and en content", () => {
    expect(() => assertPublicBrand(contentPt)).not.toThrow();
    expect(() => assertPublicBrand(contentEn)).not.toThrow();
  });

  it("rejects the Codeness brand typo in public copy", () => {
    expect(() => assertPublicBrand(withBrandTypo(contentPt))).toThrow(
      /Codeness|codeness/i,
    );
  });

  it("rejects the codeness.com.br typosquat domain", () => {
    expect(() => assertPublicBrand(withWrongDomain(contentEn))).toThrow(
      /codeness\.com\.br/i,
    );
  });
});
