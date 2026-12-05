import { describe, expect, it } from "vitest";

import { contentEn } from "@/content/en";
import { contentPt } from "@/content/pt";
import { getHeroCtas } from "@/domain/content/hero-ctas";

describe("hero CTAs", () => {
  it("points the primary CTA at projects and the secondary at contact", () => {
    const ctas = getHeroCtas(contentPt);
    expect(ctas.primary).toEqual({ label: "Ver projetos", href: "#projects" });
    expect(ctas.secondary).toEqual({ label: "Contato", href: "#contact" });
  });

  it("localizes labels", () => {
    expect(getHeroCtas(contentEn).primary.label).toBe("View projects");
  });
});
