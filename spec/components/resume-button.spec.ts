import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import { ResumeButton } from "@/components/sections/ResumeButton";
import { contentEn } from "@/content/en";
import { contentPt } from "@/content/pt";

const render = (content: typeof contentPt) =>
  renderToStaticMarkup(
    createElement(ResumeButton, {
      resume: content.resume,
      tone: "default",
      opensInNewTab: content.ui.opensInNewTab,
    }),
  );

describe("ResumeButton", () => {
  it.each([
    ["pt", contentPt, "/curriculo-wesley-nunes.pdf", "Ver currículo"],
    ["en", contentEn, "/curriculo-wesley-nunes-en.pdf", "View resume"],
  ] as const)(
    "has a single view link to the %s PDF, with no download link",
    (_l, content, href, label) => {
      const html = render(content);
      expect(html.match(/<a /g)).toHaveLength(1);
      expect(html).toContain(`href="${href}"`);
      expect(html).toContain('target="_blank"');
      expect(html).toContain('rel="noopener noreferrer"');
      expect(html).toContain(label);
      expect(html).not.toMatch(/\bdownload\b/i);
    },
  );

  it("renders nothing when the PDF of the language is missing", () => {
    const missing = {
      ...contentPt,
      resume: { ...contentPt.resume, fileName: "nao-existe.pdf" },
    };
    expect(render(missing)).toBe("");
  });
});
