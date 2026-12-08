import { describe, expect, it } from "vitest";

import { parseTheme, resolveTheme, shouldResetScrollOnLoad } from "@/domain/theme/theme";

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

describe("scroll position", () => {
  it("parses a stored position and rejects bad values", async () => {
    const { parseScrollPosition } = await import("@/domain/theme/theme");
    expect(parseScrollPosition("1203")).toBe(1203);
    expect(parseScrollPosition("0")).toBe(0);
    expect(parseScrollPosition(null)).toBeNull();
    expect(parseScrollPosition("abc")).toBeNull();
    expect(parseScrollPosition("-4")).toBeNull();
  });
});

describe("shouldResetScrollOnLoad", () => {
  it("resets only on a plain reload", () => {
    expect(shouldResetScrollOnLoad("reload", false, "")).toBe(true);
  });
  it("keeps the saved language-switch position, anchors and other navigations", () => {
    expect(shouldResetScrollOnLoad("reload", true, "")).toBe(false);
    expect(shouldResetScrollOnLoad("reload", false, "#contact")).toBe(false);
    expect(shouldResetScrollOnLoad("navigate", false, "")).toBe(false);
    expect(shouldResetScrollOnLoad("back_forward", false, "")).toBe(false);
    expect(shouldResetScrollOnLoad(undefined, false, "")).toBe(false);
  });
});
