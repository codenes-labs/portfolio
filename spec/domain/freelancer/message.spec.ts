import { describe, expect, it } from "vitest";

import { contentEn } from "@/content/en";
import { contentPt } from "@/content/pt";
import {
  buildFreelancerMessage,
  validateFreelancerForm,
  type FreelancerForm,
} from "@/domain/freelancer/message";
import { buildWhatsappUrl, WHATSAPP_NUMBER } from "@/domain/freelancer/whatsapp";

const base: FreelancerForm = {
  name: "Ana",
  company: "",
  service: "development",
  description: "",
};

describe("freelancer message", () => {
  it("builds the pt text without company", () => {
    expect(buildFreelancerMessage(base, contentPt.freelancer)).toBe(
      "Olá, Nunes! Sou Ana. Tenho interesse em desenvolvimento.",
    );
  });

  it("adds company and description when given", () => {
    const text = buildFreelancerMessage(
      { ...base, company: "Acme", service: "quality", description: "Preciso de testes E2E." },
      contentPt.freelancer,
    );
    expect(text).toBe(
      "Olá, Nunes! Sou Ana, da empresa Acme. Tenho interesse em qualidade e testes. Preciso de testes E2E.",
    );
  });

  it("builds the en text in English", () => {
    const text = buildFreelancerMessage(
      { ...base, company: "Acme", service: "infrastructure" },
      contentEn.freelancer,
    );
    expect(text).toBe("Hi, Nunes! I'm Ana, from Acme. I'm interested in infrastructure.");
  });

  it("trims spaces and ignores a blank company", () => {
    const text = buildFreelancerMessage(
      { ...base, name: "  Ana  ", company: "   " },
      contentPt.freelancer,
    );
    expect(text).toBe("Olá, Nunes! Sou Ana. Tenho interesse em desenvolvimento.");
  });
});

describe("freelancer validation", () => {
  it("requires the name", () => {
    expect(validateFreelancerForm({ ...base, name: "  " })).toEqual({ name: "required" });
    expect(validateFreelancerForm(base)).toEqual({});
  });

  it("requires a description only for the Outros service", () => {
    expect(validateFreelancerForm({ ...base, service: "other" })).toEqual({
      description: "required",
    });
    expect(
      validateFreelancerForm({ ...base, service: "other", description: "  " }),
    ).toEqual({ description: "required" });
    expect(
      validateFreelancerForm({ ...base, service: "other", description: "Ajuda com API" }),
    ).toEqual({});
    expect(validateFreelancerForm({ ...base, service: "quality" })).toEqual({});
  });

  it("has the same four services in pt and en", () => {
    const ids = ["development", "quality", "infrastructure", "other"];
    expect(contentPt.freelancer.services.map((s) => s.id)).toEqual(ids);
    expect(contentEn.freelancer.services.map((s) => s.id)).toEqual(ids);
  });
});

describe("wa.me link", () => {
  it("encodes the whole text with encodeURIComponent", () => {
    const text = "Olá, Nunes! Sou Ana & Cia. Preciso de 100% ajuda?";
    const url = buildWhatsappUrl(text);
    expect(url).toBe(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`);
    expect(new URL(url).searchParams.get("text")).toBe(text);
    expect(url.split("?")[1]).not.toMatch(/[ &]|\s/);
  });
});
