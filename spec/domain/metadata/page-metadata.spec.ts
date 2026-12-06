import { describe, expect, it } from "vitest";

import {
  buildPageMetadataSpec,
  pathForLocale,
} from "@/domain/metadata/page-metadata";

describe("page metadata", () => {
  it("builds localized paths", () => {
    expect(pathForLocale("pt", "/")).toBe("/pt");
    expect(pathForLocale("en", "/")).toBe("/en");
  });

  it("includes hreflang alternates and x-default on pt", () => {
    const spec = buildPageMetadataSpec("pt", "home");

    expect(spec.canonicalPath).toBe("/pt");
    expect(spec.languages).toEqual({
      "pt-BR": "/pt",
      en: "/en",
      "x-default": "/pt",
    });
  });

  it("names the person, the role, and the Codenes brand per locale", () => {
    const pt = buildPageMetadataSpec("pt", "home");
    const en = buildPageMetadataSpec("en", "home");

    expect(pt.title).toContain("Wesley Nunes");
    expect(pt.title).toBe("Wesley Nunes — Portfólio · Codenes");
    expect(en.title).toBe("Wesley Nunes — Portfolio · Codenes");
    expect(en.title).not.toBe(pt.title);
    expect(en.description).not.toBe(pt.description);
    for (const spec of [pt, en]) {
      expect(spec.title).not.toMatch(/codeness/i);
      expect(spec.description).not.toMatch(/5588|whatsapp|wa\.me/i);
    }
  });
});
