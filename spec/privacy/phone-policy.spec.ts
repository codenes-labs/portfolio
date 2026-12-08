import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import path from "node:path";

import { describe, expect, it } from "vitest";

import { contentEn } from "@/content/en";
import { contentPt } from "@/content/pt";
import { WHATSAPP_NUMBER } from "@/domain/freelancer/whatsapp";

/**
 * The owner chose to show the phone number in the two resume PDFs. Later he also
 * authorized it for ONE more use: the wa.me link of the Freelancer button. That
 * number lives in a single constant file and nowhere else (no visible text, content/,
 * JSON-LD, sitemap, docs, or HTML). The number itself is never written in this spec:
 * the checks use a phone-shaped pattern and the constant imported from the code.
 */
const PHONE_PATTERN = /\(\d{2}\)\s?\d{4,5}\s?-\s?\d{4}|\b\d{2}\s?9\d{4}-?\d{4}\b/;
const WHATSAPP_PATTERN = /wa\.me|api\.whatsapp|whatsapp\.com/i;
const ALLOWED_FILE = "domain/freelancer/whatsapp.ts";
const NATIONAL_NUMBER = WHATSAPP_NUMBER.slice(2);
const norm = (file: string) => file.split(path.sep).join("/").replace(/^\.\//, "");
const hasNumber = (text: string) =>
  text.includes(WHATSAPP_NUMBER) || text.includes(NATIONAL_NUMBER);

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

  it("holds the WhatsApp number in exactly one source file, the Freelancer constant", () => {
    const offenders = listTextFiles(".")
      .filter((file) => hasNumber(readFileSync(file, "utf8")))
      .map(norm);
    expect(offenders).toEqual([ALLOWED_FILE]);
    expect(WHATSAPP_NUMBER).toMatch(/^55\d{11}$/);
  });

  it("keeps the phone number out of the build output (HTML, RSC payload, sitemap, JSON-LD)", () => {
    const offenders = listBuildFiles("out").filter(
      (file) =>
        PHONE_PATTERN.test(readFileSync(file, "utf8")) ||
        (!/\.js$/.test(file) && hasNumber(readFileSync(file, "utf8"))),
    );
    expect(offenders).toEqual([]);
  });

  it("builds the wa.me link only in the Freelancer constant file, never in the build HTML", () => {
    const roots = ["app", "components", "content", "domain", "delivery", "public"];
    const offenders = roots
      .flatMap((root) => (existsSync(root) ? listTextFiles(root) : []))
      .filter((file) => WHATSAPP_PATTERN.test(readFileSync(file, "utf8")))
      .map(norm);
    expect(offenders).toEqual([ALLOWED_FILE]);

    const buildOffenders = listBuildFiles("out").filter(
      (file) => !/\.js$/.test(file) && WHATSAPP_PATTERN.test(readFileSync(file, "utf8")),
    );
    expect(buildOffenders).toEqual([]);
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
