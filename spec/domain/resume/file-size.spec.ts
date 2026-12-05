import { describe, expect, it } from "vitest";

import { formatFileSize } from "@/domain/resume/file-size";

describe("formatFileSize", () => {
  it("formats KB and MB", () => {
    expect(formatFileSize(120 * 1024)).toBe("120 KB");
    expect(formatFileSize(10)).toBe("1 KB");
    expect(formatFileSize(2.5 * 1024 * 1024)).toBe("2.5 MB");
  });
});
