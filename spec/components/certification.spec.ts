import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import { Certification } from "@/components/sections/Certification";
import { contentEn } from "@/content/en";
import { contentPt } from "@/content/pt";

const CERTIFICATE_URL =
  "https://certificados.digitalcollege.com.br/certificate/GT-FORM-2026-0216";

describe("Certification section", () => {
  it.each([
    ["pt", contentPt, "Ver certificado", "(abre em nova aba)"],
    ["en", contentEn, "View certificate", "(opens in a new tab)"],
  ] as const)(
    "links to the public certificate page (%s)",
    (_l, content, label, note) => {
      expect(content.certification.certificateUrl).toBe(CERTIFICATE_URL);

      const html = renderToStaticMarkup(
        createElement(Certification, { content }),
      );
      const anchor = html.match(
        new RegExp(`<a [^>]*href="${CERTIFICATE_URL}"[^>]*>[\\s\\S]*?</a>`),
      )?.[0];

      expect(anchor).toBeDefined();
      expect(anchor).toContain('target="_blank"');
      expect(anchor).toContain('rel="noopener noreferrer"');
      expect(anchor).toContain("min-h-12");
      expect(anchor).toContain(label);
      expect(anchor).toContain(note);
    },
  );

  it.each([
    ["pt", contentPt, "Início em jul/2024 (incompleto)"],
    ["en", contentEn, "Started Jul 2024 (not completed)"],
  ] as const)("shows the education start date, no other status (%s)", (_l, content, period) => {
    const html = renderToStaticMarkup(createElement(Certification, { content }));
    const card = html.slice(html.indexOf('aria-labelledby="education-title"'));
    expect(card).toContain("UNIASSELVI");
    expect(card).toContain(period);
    expect(card).not.toMatch(
      /pausado|on hold|conclu[ií]d|formad|graduated|cursando|studying|andamento|in progress/i,
    );
  });

  it("never links to a PDF of the certificate", () => {
    const html = renderToStaticMarkup(
      createElement(Certification, { content: contentPt }),
    );
    expect(html).not.toMatch(/href="[^"]*\.pdf"/i);
  });
});
