import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import path from "node:path";

import { describe, expect, it } from "vitest";

import { contentEn } from "@/content/en";
import { contentPt } from "@/content/pt";

/**
 * The owner chose to show the phone number in the two resume PDFs only.
 * It must not appear in any other file of the repository or of the build output.
 * The number itself is never written here: the check uses a phone-shaped pattern.
 */
const PHONE_PATTERN = /\(\d{2}\)\s?\d{4,5}\s?-\s?\d{4}|\b\d{2}\s?9\d{4}-?\d{4}\b/;
const WHATSAPP_PATTERN = /wa\.me|api\.whatsapp|whatsapp\.com/i;

const SKIPPED_DIRS = new Set([
  "node_modules",
  ".git",
  ".next",
  "out",
  ".wrangler",
  "coverage",
]);
const BINARY_EXTENSIONS = /\.(pdf|png|jpe?g|webp|gif|ico|woff2?|ttf|otf)$/i;
const RESUME_PDFS = new Set([
  contentPt.resume.fileName,
  contentEn.resume.fileName,
]);

function listTextFiles(dir: string): string[] {
  const files: string[] = [];
  for (const entry of readdirSync(dir)) {
    const full = path.join(dir, entry);
    if (statSync(full).isDirectory()) {
      if (!SKIPPED_DIRS.has(entry)) files.push(...listTextFiles(full));
    } else if (!BINARY_EXTENSIONS.test(entry)) {
      files.push(full);
    }
  }
  return files;
}

function listBuildFiles(dir: string): string[] {
  if (!existsSync(dir)) return [];
  const files: string[] = [];
  for (const entry of readdirSync(dir)) {
    const full = path.join(dir, entry);
    if (statSync(full).isDirectory()) files.push(...listBuildFiles(full));
    else if (!BINARY_EXTENSIONS.test(entry)) files.push(full);
  }
  return files;
}

describe("phone number policy", () => {
  it("keeps the phone number out of every repository file except the resume PDFs", () => {
    const offenders = listTextFiles(".").filter((file) =>
      PHONE_PATTERN.test(readFileSync(file, "utf8")),
    );
    expect(offenders).toEqual([]);
  });

  it("keeps the phone number out of the build output (HTML, sitemap, JSON-LD)", () => {
    const offenders = listBuildFiles("out").filter((file) =>
      PHONE_PATTERN.test(readFileSync(file, "utf8")),
    );
    expect(offenders).toEqual([]);
  });

  it("does not link to WhatsApp anywhere in the site code or build", () => {
    const roots = ["app", "components", "content", "domain", "delivery", "public"];
    const files = [
      ...roots.flatMap((root) => (existsSync(root) ? listTextFiles(root) : [])),
      ...listBuildFiles("out"),
    ];
    const offenders = files.filter((file) =>
      WHATSAPP_PATTERN.test(readFileSync(file, "utf8")),
    );
    expect(offenders).toEqual([]);
  });

  it("allows only the two resume PDFs in public/, and no WhatsApp link in them", () => {
    const pdfs = readdirSync("public").filter((f) => /\.pdf$/i.test(f));
    expect(RESUME_PDFS.size).toBe(2);
    expect(pdfs.filter((f) => !RESUME_PDFS.has(f))).toEqual([]);
    for (const name of pdfs) {
      const bytes = readFileSync(`public/${name}`).toString("latin1");
      expect(bytes.startsWith("%PDF"), name).toBe(true);
      expect(bytes, name).not.toMatch(WHATSAPP_PATTERN);
    }
  });
});
