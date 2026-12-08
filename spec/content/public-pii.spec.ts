import { describe, expect, it } from "vitest";

import { contentEn } from "@/content/en";
import { contentPt } from "@/content/pt";
import type { ContactInfo, PortfolioContent } from "@/content/types";

const PUBLIC_CONTACT_KEYS: (keyof ContactInfo)[] = [
  "email",
  "linkedinUrl",
  "githubUrl",
  "repositoriesUrl",
];

function assertPublicPii(content: PortfolioContent) {
  expect(Object.keys(content.contact).sort()).toEqual(
    [...PUBLIC_CONTACT_KEYS].sort(),
  );
  expect(content.contact.email).toBe("wesleynunes.dev@gmail.com");
  expect(content.person.photoPath).toBe("/nunes.webp");

  const blob = JSON.stringify(content);
  expect(blob).not.toMatch(/sk-|api[_-]?key|\.env|password|senha/i);
  // The word "WhatsApp" may appear in the Freelancer form copy; the link and the number may not.
  expect(blob).not.toMatch(/wa\.me|\b55\d{10,11}\b|\d{2}\s?9\d{4}-?\d{4}/i);
  expect(blob).not.toMatch(/\bCPF\b|\d{3}\.\d{3}\.\d{3}-\d{2}/i);
}

describe("public PII allowlist", () => {
  it("exposes only e-mail, LinkedIn, and GitHub links", () => {
    assertPublicPii(contentPt);
    assertPublicPii(contentEn);
  });
});
