import { statSync } from "node:fs";
import path from "node:path";

export type ResumeFile = { href: string; bytes: number };

/** Looks for the resume in `public/` at build time. Returns null when it is absent. */
export function findResume(
  fileName: string,
  publicDir: string = path.join(process.cwd(), "public"),
): ResumeFile | null {
  if (path.basename(fileName) !== fileName) {
    return null;
  }
  try {
    const stat = statSync(path.join(publicDir, fileName));
    return stat.isFile() ? { href: `/${fileName}`, bytes: stat.size } : null;
  } catch {
    return null;
  }
}
