/**
 * Pure focus-trap rule for a modal dialog. Given the focusable elements inside
 * it (in DOM order), the currently focused one, and the Tab direction, returns
 * the element that must receive focus, or null when the browser may move it.
 */
export function nextTrappedFocus<T>(
  focusables: readonly T[],
  active: T | null,
  shiftKey: boolean,
): T | null {
  if (focusables.length === 0) return null;
  const first = focusables[0];
  const last = focusables[focusables.length - 1];
  const index = active === null ? -1 : focusables.indexOf(active);
  if (index === -1) return shiftKey ? last : first;
  if (shiftKey && active === first) return last;
  if (!shiftKey && active === last) return first;
  return null;
}

/** True for the keys that close the dialog. */
export function isCloseKey(key: string): boolean {
  return key === "Escape" || key === "Esc";
}

/**
 * A click closes the dialog only when it both started and ended on the backdrop.
 * Closing on click (not mousedown) lets the browser finish its own focus change
 * first, so focus can then return to the trigger button.
 */
export function isBackdropClick<T>(pressedOnBackdrop: boolean, target: T, backdrop: T): boolean {
  return pressedOnBackdrop && target === backdrop;
}
