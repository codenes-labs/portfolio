import type { PortfolioContent } from "@/content/types";
import { sectionIds } from "@/domain/navigation/sections";

export type HeroCta = {
  label: string;
  href: string;
};

export function getHeroCtas(content: PortfolioContent): {
  primary: HeroCta;
  secondary: HeroCta;
} {
  return {
    primary: {
      label: content.hero.primaryCtaLabel,
      href: `#${sectionIds.projects}`,
    },
    secondary: {
      label: content.hero.secondaryCtaLabel,
      href: `#${sectionIds.contact}`,
    },
  };
}
