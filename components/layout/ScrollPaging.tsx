"use client";

import { useEffect } from "react";

/**
 * Desktop only: one wheel turn or arrow key moves one screen.
 * Mobile, open dialogs and the open menu keep the normal free scroll.
 */
export function ScrollPaging() {
  useEffect(() => {
    const root = document.documentElement;
    const wide = matchMedia("(min-width:700px)");
    const calm = matchMedia("(prefers-reduced-motion:reduce)");
    let target: number | null = null;
    let targetAt = 0;
    let jumpAt = 0;
    let wheelAt = 0;
    let last = 0;
    let sum = 0;

    const free = () =>
      !wide.matches ||
      !!document.querySelector("dialog[open]") ||
      document.body.style.overflow === "hidden" ||
      !!document.querySelector(".fback");
    const sections = () =>
      Array.from(document.querySelectorAll<HTMLElement>("main section"));
    const limit = () => root.scrollHeight - innerHeight;

    function jump(direction: number) {
      const list = sections();
      if (list.length === 0) return;
      const y =
        target !== null && performance.now() - targetAt < 1200 ? target : scrollY;
      const view = innerHeight;
      const tops = list.map((s) => Math.round(s.getBoundingClientRect().top + scrollY));
      let i = 0;
      tops.forEach((t, k) => {
        if (t <= y + 4) i = k;
      });
      const base = i + 1 < list.length ? tops[i + 1] : root.scrollHeight;
      let next: number;
      if (direction > 0) {
        next = base - (y + view) > 24 ? Math.min(y + view * 0.8, base - view) : base;
      } else if (y - tops[i] > 24) {
        next = Math.max(tops[i], y - view * 0.8);
      } else if (i > 0) {
        const height = tops[i] - tops[i - 1];
        next = height <= view + 24 ? tops[i - 1] : tops[i] - view;
      } else {
        next = 0;
      }
      next = Math.max(0, Math.min(limit(), next));
      if (Math.abs(next - scrollY) < 2) return;
      target = next;
      targetAt = jumpAt = performance.now();
      scrollTo({ top: next, behavior: calm.matches ? "instant" : "smooth" });
    }

    function onWheel(event: WheelEvent) {
      if (free() || event.ctrlKey || Math.abs(event.deltaX) > Math.abs(event.deltaY)) {
        return;
      }
      event.preventDefault();
      const now = performance.now();
      const delta = event.deltaY * (event.deltaMode ? 33 : 1);
      const size = Math.abs(delta);
      const gap = now - wheelAt;
      const fresh = gap > 90 || (size >= last && size >= 8);
      if (gap > 200 || delta * sum < 0) sum = 0;
      wheelAt = now;
      last = size;
      if (now - jumpAt < 700 || (!fresh && sum === 0)) return;
      sum += delta;
      if (Math.abs(sum) >= 30) {
        sum = 0;
        jump(Math.sign(delta));
      }
    }

    function onKey(event: KeyboardEvent) {
      const el = event.target instanceof Element ? event.target : null;
      if (
        free() ||
        event.defaultPrevented ||
        event.ctrlKey ||
        event.altKey ||
        event.metaKey ||
        el?.closest("input,select,textarea,[role=tablist]")
      ) {
        return;
      }
      if (event.key === " " && el?.closest("button,a")) return;
      const direction = (
        {
          ArrowDown: 1,
          PageDown: 1,
          " ": event.shiftKey ? -1 : 1,
          ArrowUp: -1,
          PageUp: -1,
        } as Record<string, number>
      )[event.key];
      if (!direction) return;
      event.preventDefault();
      if (performance.now() - jumpAt > 400) jump(direction);
    }

    const onEnd = () => {
      target = null;
    };
    addEventListener("wheel", onWheel, { passive: false });
    addEventListener("keydown", onKey);
    addEventListener("scrollend", onEnd);
    return () => {
      removeEventListener("wheel", onWheel);
      removeEventListener("keydown", onKey);
      removeEventListener("scrollend", onEnd);
    };
  }, []);

  return null;
}
