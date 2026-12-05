import { describe, expect, it } from "vitest";

import { contentEn } from "@/content/en";
import { contentPt } from "@/content/pt";

const SALES_TERMS =
  /faturamento|convers(ão|ao)|marketing digital|copywriting|\bSEO\b|\bgrowth\b|revenue|conversion|digital marketing|freelance|orçamento|catálogo|catalog/i;

const INVENTED_LEVELS =
  /\b(avançado|intermediário|iniciante|expert|advanced|intermediate|beginner|\d+\s*%|\d+\s*anos? de experiência|\d+\+? years)\b/i;

describe("AI engineer portfolio copy", () => {
  for (const [locale, content] of [
    ["pt", contentPt],
    ["en", contentEn],
  ] as const) {
    it(`${locale}: has no sales or service-catalog language`, () => {
      expect(JSON.stringify(content)).not.toMatch(SALES_TERMS);
    });

    it(`${locale}: declares no proficiency level or invented metric`, () => {
      expect(JSON.stringify(content)).not.toMatch(INVENTED_LEVELS);
    });

    it(`${locale}: leaves no unfilled placeholder`, () => {
      expect(JSON.stringify(content)).not.toMatch(/\[preencha|\[fill|\bTODO\b/);
    });

    it(`${locale}: stack groups are not rated`, () => {
      for (const group of content.stack.groups) {
        for (const item of group.items) {
          expect(Object.keys(item).sort()).toEqual(["iconSlug", "label"]);
        }
      }
    });
  }
});
