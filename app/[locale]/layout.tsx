import type { Metadata } from "next";
import { Figtree, JetBrains_Mono, Syne } from "next/font/google";
import { notFound } from "next/navigation";

import { buildHomePageMetadata } from "@/delivery/next/build-home-metadata";
import { serializeJsonLd } from "@/delivery/next/serialize-jsonld";
import { getPortfolioContent } from "@/domain/content/get-portfolio-content";
import {
  isLocale,
  localeToHtmlLang,
  locales,
} from "@/domain/i18n/locale";
import { buildOrganizationJsonLd } from "@/domain/seo/organization-jsonld";
import { THEME_STORAGE_KEY } from "@/domain/theme/theme";
import { PreferencesSync } from "@/components/layout/PreferencesSync";

const display = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
  weight: ["700", "800"],
});

const body = Figtree({
  variable: "--font-figtree",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const mono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: LayoutProps<"/[locale]">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) {
    return {};
  }
  return buildHomePageMetadata(locale, "home");
}

const themeScript = `try{var t=localStorage.getItem(${JSON.stringify(THEME_STORAGE_KEY)});document.documentElement.dataset.theme=t==="dark"||(t!=="light"&&matchMedia("(prefers-color-scheme: dark)").matches)?"dark":"light"}catch(e){}`;

export default async function LocaleLayout({
  children,
  params,
}: LayoutProps<"/[locale]">) {
  const { locale } = await params;

  if (!isLocale(locale)) {
    notFound();
  }

  const content = getPortfolioContent(locale);
  const jsonLd = serializeJsonLd(buildOrganizationJsonLd(content));

  return (
    <html
      lang={localeToHtmlLang(locale)}
      suppressHydrationWarning
      className={`${display.variable} ${body.variable} ${mono.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="flex min-h-full flex-col font-sans">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonLd }}
        />
        <PreferencesSync />
        {children}
      </body>
    </html>
  );
}
