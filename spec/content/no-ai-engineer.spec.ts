import { describe, expect, it } from "vitest";

import { contentEn } from "@/content/en";
import { contentPt } from "@/content/pt";

const FORBIDDEN = /Engenheir[oa] de IA|Engenharia de IA|AI Engineer|AI Engineering/i;

describe("positioning is QA, not AI engineer", () => {
  for (const [locale, content] of [["pt", contentPt], ["en", contentEn]] as const) {
    it(`${locale}: content never uses the old AI engineer title`, () => {
      expect(JSON.stringify(content)).not.toMatch(FORBIDDEN);
    });
  }
});
