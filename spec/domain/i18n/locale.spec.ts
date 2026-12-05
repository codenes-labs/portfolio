import { describe, expect, it } from "vitest";

import {
  defaultLocale,
  isLocale,
  localeToHrefLang,
  localeToHtmlLang,
} from "@/domain/i18n/locale";

describe("locale", () => {
  it("treats pt and en as valid locales", () => {
    expect(isLocale("pt")).toBe(true);
    expect(isLocale("en")).toBe(true);
  });

  it("rejects unknown locale strings", () => {
    expect(isLocale("fr")).toBe(false);
    expect(isLocale("")).toBe(false);
  });

  it("maps locales to html and hreflang tags", () => {
    expect(localeToHtmlLang("pt")).toBe("pt-BR");
    expect(localeToHtmlLang("en")).toBe("en");
    expect(localeToHrefLang("pt")).toBe("pt-BR");
    expect(localeToHrefLang("en")).toBe("en");
  });

  it("defaults to portuguese", () => {
    expect(defaultLocale).toBe("pt");
  });
});
