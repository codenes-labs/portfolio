"use client";

import { type KeyboardEvent, type ReactNode, useRef, useState } from "react";

import { Icon } from "@/components/ui/Icon";
import { type MenuEvent, nextMenuState } from "@/domain/navigation/menu-state";

type MobileMenuProps = {
  links: { href: string; label: string }[];
  openLabel: string;
  closeLabel: string;
  navLabel: string;
  children?: ReactNode;
};

export function MobileMenu({
  links,
  openLabel,
  closeLabel,
  navLabel,
  children,
}: MobileMenuProps) {
  const [open, setOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);

  function send(event: MenuEvent) {
    const next = nextMenuState(open, event);
    setOpen(next.open);
    if (next.restoreFocus) {
      buttonRef.current?.focus();
    }
  }

  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key === "Escape") {
      send("escape");
    }
  }

  return (
    <div className="lg:hidden" onKeyDown={onKeyDown}>
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls="mobile-nav"
        aria-label={open ? closeLabel : openLabel}
        onClick={() => send("toggle")}
        className="inline-flex size-11 items-center justify-center rounded-full border border-border"
      >
        <Icon name={open ? "close" : "menu"} />
      </button>
      <nav
        id="mobile-nav"
        aria-label={navLabel}
        hidden={!open}
        className="absolute inset-x-0 top-16 border-b border-border bg-card shadow-lg"
      >
        <ul className="container-site flex flex-col py-2">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={() => send("link-click")}
                className="flex min-h-12 items-center text-base font-medium"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        {children ? (
          <div className="container-site pb-4">{children}</div>
        ) : null}
      </nav>
    </div>
  );
}
