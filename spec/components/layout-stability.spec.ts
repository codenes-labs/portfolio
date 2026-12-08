import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import { Experience } from "@/components/sections/Experience";
import { Hero } from "@/components/sections/Hero";
import { contentEn } from "@/content/en";
import { contentPt } from "@/content/pt";

describe("Hero keeps its size when the language changes", () => {
  it.each([
    ["pt", contentPt, contentEn],
    ["en", contentEn, contentPt],
  ] as const)("%s: the other language sits invisible, inert and aria-hidden in the same cell", (_l, current, other) => {
    const html = renderToStaticMarkup(createElement(Hero, { content: current }));
    expect(html).toContain(current.hero.roleLine);
    const ghosts = html.match(/aria-hidden="true" inert="" class="invisible[^"]*"/g) ?? [];
    expect(ghosts).toHaveLength(3);
    expect(html).toContain(other.hero.roleLine);
    expect(html).toContain(other.hero.subtitle);
  });
});

describe("How I work uses the same cards as the differentiators", () => {
  it.each([
    ["pt", contentPt],
    ["en", contentEn],
  ] as const)("%s: one card per item in the same 2-column grid", (_l, content) => {
    const html = renderToStaticMarkup(createElement(Experience, { content }));
    const cardClass = "rounded-card border border-border bg-card p-5 shadow-[var(--shadow-card)]";
    const grid = "grid grid-cols-[minmax(0,1fr)] gap-5 sm:grid-cols-2";
    expect(html.split(grid).length - 1).toBe(2);
    expect(html.split(`<li class="${cardClass}">`).length - 1).toBe(1 + 4 + content.differentiators.work.items.length);
    for (const item of content.differentiators.work.items) {
      expect(html).toContain(`<li class="${cardClass}"><span class="text-label">`);
      expect(html).toContain(item.title);
      expect(html).toContain(item.description);
    }
    expect(html).toContain(content.differentiators.work.heading);
    expect(html).not.toContain("bg-muted p-6");
  });
});
