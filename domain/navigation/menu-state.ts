export type MenuEvent = "toggle" | "link-click" | "escape";

export type MenuTransition = {
  open: boolean;
  /** True when focus must go back to the menu button. */
  restoreFocus: boolean;
};

export function nextMenuState(open: boolean, event: MenuEvent): MenuTransition {
  switch (event) {
    case "toggle":
      return { open: !open, restoreFocus: false };
    case "link-click":
      return { open: false, restoreFocus: false };
    case "escape":
      return { open: false, restoreFocus: open };
  }
}
