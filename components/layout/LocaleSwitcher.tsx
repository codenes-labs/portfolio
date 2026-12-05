"use client";

import Link from "next/link";

import { type Locale, locales } from "@/domain/i18n/locale";
import { SCROLL_STORAGE_KEY } from "@/domain/theme/theme";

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
    <ul
      aria-label={label}
      className="flex items-center rounded-full border border-border p-0.5 font-mono text-xs"
    >
      {locales.map((locale) => (
        <li key={locale}>
          <Link
            href={`/${locale}`}
            scroll={false}
            hrefLang={locale}
            lang={locale}
            aria-current={locale === current ? "true" : undefined}
            onClick={rememberScroll}
            className={`inline-flex min-h-10 min-w-10 items-center justify-center rounded-full px-2 uppercase ${
              locale === current
                ? "bg-foreground text-background"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            {locale}
          </Link>
        </li>
      ))}
    </ul>
  );
}
