import { describe, expect, it } from "vitest";

import { isBackdropClick, isCloseKey, nextTrappedFocus } from "@/domain/dialog/focus-trap";

const items = ["close", "name", "submit"];

describe("focus trap", () => {
  it("wraps Tab from the last element to the first", () => {
    expect(nextTrappedFocus(items, "submit", false)).toBe("close");
  });

  it("wraps Shift+Tab from the first element to the last", () => {
    expect(nextTrappedFocus(items, "close", true)).toBe("submit");
  });

  it("lets the browser move focus inside the dialog", () => {
    expect(nextTrappedFocus(items, "name", false)).toBeNull();
    expect(nextTrappedFocus(items, "name", true)).toBeNull();
  });

  it("pulls focus back in when it is outside the dialog", () => {
    expect(nextTrappedFocus(items, null, false)).toBe("close");
    expect(nextTrappedFocus(items, "outside", true)).toBe("submit");
  });

  it("does nothing when there is nothing to focus", () => {
    expect(nextTrappedFocus([], null, false)).toBeNull();
  });

  it("closes on Escape only", () => {
    expect(isCloseKey("Escape")).toBe(true);
    expect(isCloseKey("Enter")).toBe(false);
  });
});

describe("backdrop click", () => {
  const backdrop = {};
  it("closes only when the press and the click are both on the backdrop", () => {
    expect(isBackdropClick(true, backdrop, backdrop)).toBe(true);
  });
  it("does not close when the press started inside the panel (text selection drag)", () => {
    expect(isBackdropClick(false, backdrop, backdrop)).toBe(false);
  });
  it("does not close for a click on the panel", () => {
    expect(isBackdropClick(true, {}, backdrop)).toBe(false);
  });
});
