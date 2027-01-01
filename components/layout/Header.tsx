"use client";

import { useEffect, useRef, useState } from "react";

import { LocaleSwitcher } from "@/components/layout/LocaleSwitcher";
import { ThemeToggle } from "@/components/layout/ThemeToggle";
import { Wordmark } from "@/components/ui/Wordmark";
import type { PortfolioContent } from "@/content/types";
import type { Locale } from "@/domain/i18n/locale";
import { nextMenuState } from "@/domain/navigation/menu-state";
import { sectionIds } from "@/domain/navigation/sections";

type HeaderProps = {
  locale: Locale;
  content: PortfolioContent;
  /** Link to the resume PDF of this language, or null when the file is missing. */
  resumeHref: string | null;
};

export function Header({ locale, content, resumeHref }: HeaderProps) {
  const { nav, ui, brand, resume } = content;
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  const [current, setCurrent] = useState("");
  const menuButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    const behind = document.querySelectorAll<HTMLElement>("main, footer, .pular");
    behind.forEach((node) => node.toggleAttribute("inert", open));
    return () => behind.forEach((node) => node.removeAttribute("inert"));
  }, [open]);

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.key !== "Escape" || !open) return;
      const next = nextMenuState(open, "escape");
      setOpen(next.open);
      if (next.restoreFocus) menuButton.current?.focus();
    }
    const wide = matchMedia("(min-width:1120px)");
    const onWide = () => setOpen(false);
    document.addEventListener("keydown", onKey);
    wide.addEventListener("change", onWide);
    return () => {
      document.removeEventListener("keydown", onKey);
      wide.removeEventListener("change", onWide);
    };
  }, [open]);

  useEffect(() => {
    function onScroll() {
      setSolid(window.scrollY > 40);
      let active = "";
      document.querySelectorAll<HTMLElement>("main section").forEach((section) => {
        if (section.getBoundingClientRect().top < window.innerHeight * 0.4) {
          active = section.id;
        }
      });
      setCurrent(active);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { id: sectionIds.experience, label: nav.experience },
    { id: sectionIds.projects, label: nav.projects },
    { id: sectionIds.contact, label: nav.contact },
  ];
  const close = () => setOpen(nextMenuState(open, "link-click").open);

  return (
    <header id="topo" className={`${solid ? "cheio" : ""} ${open ? "ab" : ""}`.trim()}>
      <div className="l">
        <a
          className="marca"
          href={`#${sectionIds.home}`}
          aria-label={ui.homeLabel}
        >
          <Wordmark name={brand.name} />
        </a>
        <nav id="menu-principal" aria-label={ui.mainNavLabel}>
          {links.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              aria-current={current === link.id ? "true" : undefined}
              onClick={close}
            >
              {link.label}
            </a>
          ))}
          {resumeHref ? (
            <a href={resumeHref} target="_blank" rel="noopener noreferrer" onClick={close}>
              {resume.label}
              <span className="sr"> (PDF) {ui.opensInNewTab}</span>
            </a>
          ) : null}
        </nav>
        <div className="fer">
          <LocaleSwitcher current={locale} label={ui.languageLabel} />
          <ThemeToggle
            switchToDark={ui.switchToDark}
            switchToLight={ui.switchToLight}
          />
          <button
            ref={menuButton}
            id="menu"
            type="button"
            className="ic"
            aria-label={open ? ui.closeMenu : ui.openMenu}
            aria-expanded={open}
            aria-controls="menu-principal"
            onClick={() => setOpen(nextMenuState(open, "toggle").open)}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d={open ? "M6 6l12 12M18 6L6 18" : "M4 8h16M4 16h16"} />
            </svg>
          </button>
        </div>
      </div>
    </header>
  );
}
