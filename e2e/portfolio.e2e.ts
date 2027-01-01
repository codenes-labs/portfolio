import { expect, test, type Page } from "@playwright/test";

import { contentEn } from "../content/en";
import { contentPt } from "../content/pt";

const locales = [
  { locale: "pt", content: contentPt },
  { locale: "en", content: contentEn },
] as const;

const menuButton = (page: Page) => page.locator('button#menu');


test.describe("Navegação e preferências", () => {
  test("a raiz / leva para /pt", async ({ page }) => {
    await page.goto("/");
    await page.waitForURL(/\/pt\/?$/);
    await expect(page.locator("html")).toHaveAttribute("lang", /^pt/);
  });

  test("trocar pt/en mantém o ponto da página em que a pessoa estava", async ({ page }) => {
    await page.goto("/pt");
    await page.locator("#projects").scrollIntoViewIfNeeded();
    const before = await page.evaluate(() => Math.round(window.scrollY));
    expect(before).toBeGreaterThan(500);

    await page.locator('a[hreflang="en"]:visible').click();
    await page.waitForURL(/\/en\/?$/);
    await expect(page.locator("html")).toHaveAttribute("lang", /^en/);
    await expect
      .poll(() => page.evaluate(() => window.scrollY))
      .toBeGreaterThan(before * 0.5);

    await page.locator('a[hreflang="pt"]:visible').click();
    await page.waitForURL(/\/pt\/?$/);
    await expect
      .poll(() => page.evaluate(() => window.scrollY))
      .toBeGreaterThan(before * 0.5);
  });

  test("o tema claro/escuro alterna e continua depois de recarregar", async ({ page }) => {
    await page.goto("/pt");
    const html = page.locator("html");
    await expect(html).toHaveAttribute("data-theme", "light");

    const toggle = page.locator("button[aria-pressed]:visible");
    await toggle.click();
    await expect(html).toHaveAttribute("data-theme", "dark");
    await expect(toggle).toHaveAttribute("aria-pressed", "true");

    await page.reload();
    await expect(html).toHaveAttribute("data-theme", "dark");

    await page.locator("button[aria-pressed]:visible").click();
    await expect(html).toHaveAttribute("data-theme", "light");
  });

  test("no celular, o menu abre e fecha pelo botão e também com Esc", async ({ page }, info) => {
    test.skip(info.project.name !== "celular-375", "menu só existe no celular");
    await page.goto("/pt");
    const button = menuButton(page);
    const nav = page.locator("#menu-principal");

    await expect(nav).toBeHidden();
    await button.click();
    await expect(button).toHaveAttribute("aria-expanded", "true");
    await expect(nav).toBeVisible();

    await page.keyboard.press("Escape");
    await expect(button).toHaveAttribute("aria-expanded", "false");
    await expect(nav).toBeHidden();

    await button.click();
    await expect(nav).toBeVisible();
    await button.click();
    await expect(nav).toBeHidden();
  });
});

test.describe("Currículo e projetos", () => {
  for (const { locale, content } of locales) {
    test(`o botão de currículo (${locale}) abre o PDF do idioma da página`, async ({ page }) => {
      await page.goto(`/${locale}`);
      const link = page.getByRole("link", { name: content.resume.viewLabel }).first();
      await expect(link).toHaveAttribute("href", `/${content.resume.fileName}`);
      await expect(link).toHaveAttribute("target", "_blank");
      await expect(link).toHaveAttribute("rel", /noopener/);

      const response = await page.request.get(`/${content.resume.fileName}`);
      expect(response.status()).toBe(200);
      expect(response.headers()["content-type"]).toContain("application/pdf");
    });

    test(`os links dos projetos (${locale}) apontam ao endereço certo e abrem em nova aba`, async ({ page }) => {
      await page.goto(`/${locale}`);
      const projects = content.projects.filter((p) => p.published);
      expect(projects.length).toBeGreaterThan(0);

      for (const project of projects) {
        for (const href of [project.url, project.repoUrl]) {
          if (!href) continue;
          const link = page.locator(`#projects a[href="${href}"]`).first();
          await expect(link, `${project.name}: ${href}`).toHaveAttribute("target", "_blank");
          await expect(link).toHaveAttribute("rel", /noopener/);
        }
      }
    });
  }
});

test.describe("Freelancer", () => {
  const openDialog = async (page: Page) => {
    await page.goto("/pt");
    const trigger = page.getByRole("button", { name: contentPt.freelancer.buttonLabel });
    await trigger.click();
    const dialog = page.getByRole("dialog");
    await expect(dialog).toBeVisible();
    return { trigger, dialog };
  };

  test("enviar com o nome vazio mostra o erro e não abre o WhatsApp", async ({ page, context }) => {
    const { dialog } = await openDialog(page);
    let opened = false;
    context.on("page", () => {
      opened = true;
    });

    await dialog.getByRole("button", { name: contentPt.freelancer.submitLabel }).click();

    await expect(dialog.getByText(contentPt.freelancer.nameError)).toBeVisible();
    await expect(dialog.getByLabel(contentPt.freelancer.nameLabel, { exact: false }).first()).toHaveAttribute(
      "aria-invalid",
      "true",
    );
    await expect(dialog).toBeVisible();
    expect(opened).toBe(false);
  });

  test("Esc fecha a modal de qualquer foco e devolve o foco ao botão", async ({ page }) => {
    const { trigger, dialog } = await openDialog(page);
    await dialog.getByRole("combobox").focus();

    await page.keyboard.press("Escape");

    await expect(dialog).toBeHidden();
    await expect(trigger).toBeFocused();
  });
});

test.describe("Privacidade e layout", () => {
  for (const { locale } of locales) {
    test(`o HTML de /${locale} não traz número de telefone`, async ({ page }) => {
      const response = await page.request.get(`/${locale}`);
      const html = await response.text();
      // Padrões genéricos de telefone; nenhum número real é gravado neste arquivo.
      expect(html).not.toMatch(/tel:|wa\.me|api\.whatsapp\.com/i);
      expect(html).not.toMatch(/\+\s?\d{2}\s?\(?\d{2}\)?\s?\d{4,5}[-\s]?\d{4}/);
      expect(html).not.toMatch(/\(\d{2}\)\s?9?\d{4}[-\s]?\d{4}/);
      expect(html).not.toMatch(/\b55\d{10,11}\b/);
    });

    test(`/${locale} não rola na horizontal e mostra os destaques da Experiência`, async ({ page }) => {
      await page.goto(`/${locale}`);
      const { content } = locales.find((l) => l.locale === locale)!;
      const highlights = content.experience.doItems;
      expect(highlights).toHaveLength(5);
      for (const text of highlights) {
        await expect(page.locator("#experience")).toContainText(text);
      }
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
      );
      expect(overflow).toBeLessThanOrEqual(0);
    });
  }
});

test.describe("Experiência em detalhes e projetos", () => {
  test("a experiência em detalhes abre em outra tela e fecha com Voltar, Esc e o voltar do navegador", async ({ page }) => {
    await page.goto("/pt");
    const dialog = page.locator("dialog.cheia");
    const open = page.getByRole("link", { name: contentPt.experience.detailsLabel });

    await open.click();
    await expect(dialog).toBeVisible();
    await expect(page).toHaveURL(/#detalhes$/);
    await dialog.getByRole("button", { name: contentPt.experience.details.backLabel }).click();
    await expect(dialog).toBeHidden();

    await open.click();
    await expect(dialog).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();

    await open.click();
    await expect(dialog).toBeVisible();
    await page.goBack();
    await expect(dialog).toBeHidden();
  });

  test("FilaFlow e Hello Vitrine mostram Em desenvolvimento e não têm botão de abrir", async ({ page }) => {
    await page.goto("/pt");
    for (const id of ["filaflow", "hellovitrine"]) {
      const panel = page.locator(`#p-${id}`);
      await expect(panel).toContainText(contentPt.projectsSection.inDevelopmentLabel);
      await expect(panel.locator("a.lk")).toHaveCount(0);
    }
  });
});
