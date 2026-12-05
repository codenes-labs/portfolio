import Link from "next/link";

import { LocaleSwitcher } from "@/components/layout/LocaleSwitcher";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { ThemeToggle } from "@/components/layout/ThemeToggle";
import { Wordmark } from "@/components/ui/Wordmark";
import type { PortfolioContent } from "@/content/types";
import type { Locale } from "@/domain/i18n/locale";
import { sectionIds } from "@/domain/navigation/sections";

export function Header({
  locale,
  content,
}: {
  locale: Locale;
  content: PortfolioContent;
}) {
  const { nav, ui, brand } = content;
  const links = [
    { href: `#${sectionIds.experience}`, label: nav.experience },
    { href: `#${sectionIds.stack}`, label: nav.stack },
    { href: `#${sectionIds.projects}`, label: nav.projects },
    { href: `#${sectionIds.certification}`, label: nav.certification },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-card/90 backdrop-blur">
      <div className="container-site flex h-16 items-center justify-between gap-3">
        <Link href={`/${locale}#${sectionIds.home}`} aria-label={brand.name}>
          <Wordmark name={brand.name} />
        </Link>
        <nav aria-label={ui.mainNavLabel} className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="inline-flex min-h-11 items-center rounded-full px-3 text-sm font-medium text-muted-foreground hover:text-foreground"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-2">
          <div className="hidden sm:block">
            <LocaleSwitcher current={locale} label={ui.languageLabel} />
          </div>
          <ThemeToggle
            switchToDark={ui.switchToDark}
            switchToLight={ui.switchToLight}
          />
          <a
            href={`#${sectionIds.contact}`}
            className="hidden min-h-11 items-center rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground hover:opacity-90 sm:inline-flex"
          >
            {ui.contactCta}
          </a>
          <MobileMenu
            links={[
              ...links,
              { href: `#${sectionIds.contact}`, label: nav.contact },
            ]}
            openLabel={ui.openMenu}
            closeLabel={ui.closeMenu}
            navLabel={ui.mainNavLabel}
          >
            <div className="sm:hidden">
              <LocaleSwitcher current={locale} label={ui.languageLabel} />
            </div>
          </MobileMenu>
        </div>
      </div>
    </header>
  );
}
