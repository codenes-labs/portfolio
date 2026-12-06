import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";

import { describe, expect, it } from "vitest";

import { contentEn } from "@/content/en";
import { contentPt } from "@/content/pt";
import { findResume } from "@/delivery/next/find-resume";

describe("findResume", () => {
  it("returns null when the file is absent (button stays hidden)", () => {
    const dir = mkdtempSync(path.join(tmpdir(), "resume-"));
    try {
      expect(findResume("curriculo.pdf", dir)).toBeNull();
    } finally {
      rmSync(dir, { recursive: true });
    }
  });

  it("returns href and size when the file exists", () => {
    const dir = mkdtempSync(path.join(tmpdir(), "resume-"));
    try {
      writeFileSync(path.join(dir, "curriculo.pdf"), "x".repeat(2048));
      expect(findResume("curriculo.pdf", dir)).toEqual({
        href: "/curriculo.pdf",
        bytes: 2048,
      });
    } finally {
      rmSync(dir, { recursive: true });
    }
  });

  it("rejects paths that escape public/", () => {
    expect(findResume("../package.json")).toBeNull();
  });

  it("finds the resume of each locale in public/", () => {
    expect(findResume(contentPt.resume.fileName)?.href).toBe(
      "/curriculo-wesley-nunes.pdf",
    );
    expect(findResume(contentEn.resume.fileName)?.href).toBe(
      "/curriculo-wesley-nunes-en.pdf",
    );
  });
});
