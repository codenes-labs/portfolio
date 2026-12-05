import { describe, expect, it } from "vitest";

import { nextMenuState } from "@/domain/navigation/menu-state";

describe("mobile menu state", () => {
  it("toggles open and closed", () => {
    expect(nextMenuState(false, "toggle").open).toBe(true);
    expect(nextMenuState(true, "toggle").open).toBe(false);
  });

  it("closes when a link is clicked", () => {
    expect(nextMenuState(true, "link-click")).toEqual({
      open: false,
      restoreFocus: false,
    });
  });

  it("closes on Escape and returns focus to the button only if it was open", () => {
    expect(nextMenuState(true, "escape")).toEqual({
      open: false,
      restoreFocus: true,
    });
    expect(nextMenuState(false, "escape").restoreFocus).toBe(false);
  });
});
