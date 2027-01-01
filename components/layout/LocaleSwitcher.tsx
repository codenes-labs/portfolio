"use client";

import Link from "next/link";

import { type Locale, locales } from "@/domain/i18n/locale";
import { SCROLL_STORAGE_KEY } from "@/domain/theme/theme";

const names: Record<Locale, string> = { pt: "Português", en: "English" };

export function LocaleSwitcher({
  current,
  label,
}: {
  current: Locale;
  label: string;
}) {
  function rememberScroll() {
    try {
      sessionStorage.setItem(SCROLL_STORAGE_KEY, String(Math.round(window.scrollY)));
    } catch {
      /* storage blocked: the page opens at the top */
    }
  }

  return (
    <div className="idi" role="group" aria-label={label}>
      {locales.map((locale) => (
        <Link
          key={locale}
          href={`/${locale}`}
          scroll={false}
          hrefLang={locale}
          lang={locale}
          aria-label={names[locale]}
          aria-current={locale === current ? "true" : undefined}
          onClick={rememberScroll}
        >
          {locale.toUpperCase()}
        </Link>
      ))}
    </div>
  );
}
