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

const PT_GREETING = "Olá, Nunes! Vim pelo seu portfólio.";

describe("freelancer message", () => {
  it("builds the pt text without company and details", () => {
    expect(buildFreelancerMessage(base, contentPt.freelancer)).toBe(
      `${PT_GREETING}\n\n*Nome:* Ana\n*Serviço:* Desenvolvimento`,
    );
  });

  it("adds company and details, one per line, keeping accents", () => {
    const text = buildFreelancerMessage(
      {
        name: "José Açaí",
        company: "Acme",
        service: "quality",
        description: "Preciso de testes E2E.",
      },
      contentPt.freelancer,
    );
    expect(text).toBe(
      `${PT_GREETING}\n\n*Nome:* José Açaí\n*Empresa:* Acme\n*Serviço:* Qualidade e testes\n*Detalhes:* Preciso de testes E2E.`,
    );
  });

  it("builds the en text in English", () => {
    const text = buildFreelancerMessage(
      { ...base, company: "Acme", service: "infrastructure", description: "Need help." },
      contentEn.freelancer,
    );
    expect(text).toBe(
      "Hello, Nunes! I found you through your portfolio.\n\n*Name:* Ana\n*Company:* Acme\n*Service:* Infrastructure\n*Details:* Need help.",
    );
  });

  it("trims spaces and leaves out a blank company or details", () => {
    const text = buildFreelancerMessage(
      { ...base, name: "  Ana  ", company: "   ", description: " \n " },
      contentPt.freelancer,
    );
    expect(text).toBe(`${PT_GREETING}\n\n*Nome:* Ana\n*Serviço:* Desenvolvimento`);
  });

  it("keeps line breaks in the details and limits blank lines", () => {
    const text = buildFreelancerMessage(
      { ...base, description: "Linha 1\r\n  Linha 2  \n\n\n\nLinha 3" },
      contentPt.freelancer,
    );
    expect(text.endsWith("*Detalhes:* Linha 1\nLinha 2\n\nLinha 3")).toBe(true);
  });

  it("removes WhatsApp formatting characters typed by the user", () => {
    const text = buildFreelancerMessage(
      {
        ...base,
        name: "*An_a~",
        company: "`Ac*me`",
        description: "_negrito_ e ~riscado~ *forte*",
      },
      contentPt.freelancer,
    );
    expect(text).toBe(
      `${PT_GREETING}\n\n*Nome:* Ana\n*Empresa:* Acme\n*Serviço:* Desenvolvimento\n*Detalhes:* negrito e riscado forte`,
    );
  });

  it("keeps the name and company on one line", () => {
    const text = buildFreelancerMessage(
      { ...base, name: "Ana\nBob", company: "A\r\nB" },
      contentPt.freelancer,
    );
    expect(text).toContain("*Nome:* Ana Bob\n*Empresa:* A B\n");
  });
});

describe("freelancer validation", () => {
  it("requires the name", () => {
    expect(validateFreelancerForm({ ...base, name: "  " })).toEqual({ name: "required" });
    expect(validateFreelancerForm({ ...base, name: "***" })).toEqual({ name: "required" });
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
    const text = "Olá, Nunes! Sou Ana & Cia.\n\n*Nome:* Ana\nPreciso de 100% ajuda?";
    const url = buildWhatsappUrl(text);
    expect(url).toBe(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`);
    expect(new URL(url).searchParams.get("text")).toBe(text);
    expect(url.split("?")[1]).not.toMatch(/[ &]|\s/);
  });
});
