import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import { Contact } from "@/components/sections/Contact";
import { FreelancerDialog } from "@/components/sections/FreelancerDialog";
import { contentEn } from "@/content/en";
import { contentPt } from "@/content/pt";
import { WHATSAPP_NUMBER } from "@/domain/freelancer/whatsapp";

const dialog = (content: typeof contentPt) =>
  renderToStaticMarkup(
    createElement(FreelancerDialog, { copy: content.freelancer, onClose: () => {} }),
  );

describe("Freelancer dialog", () => {
  it.each([
    ["pt", contentPt],
    ["en", contentEn],
  ] as const)("%s: is an accessible modal with a real label per field", (_l, content) => {
    const html = dialog(content);
    const copy = content.freelancer;
    expect(html).toContain('role="dialog"');
    expect(html).toContain('aria-modal="true"');
    expect(html).toMatch(/aria-labelledby="[^"]+-title"/);
    expect(html.match(/<label /g)).toHaveLength(4);
    for (const label of [copy.nameLabel, copy.companyLabel, copy.serviceLabel, copy.descriptionLabel]) {
      expect(html).toContain(label);
    }
    expect(html).toContain("<select");
    expect(html.match(/<option /g)).toHaveLength(4);
    expect(html).toContain("<textarea");
    expect(html).toContain(`>${copy.closeLabel}</button>`);
    expect(html).toContain(`>${copy.submitLabel}</button>`);
    expect(html).toContain(copy.sendNote);
  });

  it("marks name as required and the description as optional until Outros", () => {
    const html = dialog(contentPt);
    expect(html).toContain("(obrigatório)");
    expect(html).toContain("(opcional)");
    expect(html).toContain('aria-required="true"');
  });

  it("shows no error text before the first submit, and never the number", () => {
    const html = dialog(contentPt);
    expect(html).not.toContain(contentPt.freelancer.nameError);
    expect(html).not.toContain(WHATSAPP_NUMBER);
    expect(html).not.toContain(WHATSAPP_NUMBER.slice(2));
  });
});

describe("Contact section", () => {
  it.each([
    ["pt", contentPt],
    ["en", contentEn],
  ] as const)("%s: has the Freelancer button next to the other contact links, with no number or wa.me", (_l, content) => {
    const html = renderToStaticMarkup(createElement(Contact, { content }));
    expect(html).toContain(`>${content.freelancer.buttonLabel}</button>`);
    expect(html).toContain('aria-haspopup="dialog"');
    expect(html).toContain("LinkedIn");
    expect(html).not.toMatch(/wa\.me/);
    expect(html).not.toContain(WHATSAPP_NUMBER);
    expect(html).not.toContain(WHATSAPP_NUMBER.slice(2));
  });
});
