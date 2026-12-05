import { describe, expect, it } from "vitest";

import { contentPt } from "@/content/pt";
import { buildOrganizationJsonLd } from "@/domain/seo/organization-jsonld";

describe("organization JSON-LD", () => {
  it("describes Codenes with the canonical domain and public links", () => {
    const jsonld = buildOrganizationJsonLd(contentPt);

    expect(jsonld["@type"]).toBe("Organization");
    expect(jsonld.name).toBe("Codenes");
    expect(jsonld.url).toBe("https://codenes.com.br");
    expect(jsonld.url).not.toContain("codeness.com.br");
    expect(jsonld.email).toBe(contentPt.contact.email);
    expect(jsonld.sameAs).toEqual([
      contentPt.contact.linkedinUrl,
      contentPt.contact.githubUrl,
    ]);
  });

  it("does not add phone or extra emails", () => {
    const blob = JSON.stringify(buildOrganizationJsonLd(contentPt));
    expect(blob).not.toMatch(/telephone|whatsapp|wa\.me/i);
    expect(blob).not.toMatch(/@codenes\.com\.br/);
  });
});
