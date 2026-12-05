import { codenesBrand } from "@/content/brand-constants";
import type { PortfolioContent } from "@/content/types";

const FORBIDDEN_BRAND = /codeness/i;

export function findForbiddenBrandHits(text: string): string[] {
  return text.match(new RegExp(FORBIDDEN_BRAND.source, "gi")) ?? [];
}

export function assertPublicBrand(content: PortfolioContent): void {
  if (content.brand.name !== codenesBrand.name) {
    throw new Error(
      `Public brand name must be ${codenesBrand.name}, got ${content.brand.name}`,
    );
  }

  if (content.brand.domain !== codenesBrand.domain) {
    throw new Error(
      `Public brand domain must be ${codenesBrand.domain}, not a typosquat such as codeness.com.br`,
    );
  }

  const publicText = JSON.stringify(content);
  const hits = findForbiddenBrandHits(publicText);
  if (hits.length > 0) {
    throw new Error(
      `Public copy must not use the Codeness typosquat (${hits.join(", ")})`,
    );
  }
}
