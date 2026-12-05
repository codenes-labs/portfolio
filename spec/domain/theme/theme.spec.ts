import { describe, expect, it } from "vitest";

import { parseTheme, resolveTheme } from "@/domain/theme/theme";

describe("theme", () => {
  it("accepts only light or dark", () => {
    expect(parseTheme("dark")).toBe("dark");
    expect(parseTheme("light")).toBe("light");
    expect(parseTheme("sepia")).toBeNull();
    expect(parseTheme(null)).toBeNull();
  });

  it("prefers the stored choice, then the system setting", () => {
    expect(resolveTheme("light", true)).toBe("light");
    expect(resolveTheme(null, true)).toBe("dark");
    expect(resolveTheme("bogus", false)).toBe("light");
  });
});
