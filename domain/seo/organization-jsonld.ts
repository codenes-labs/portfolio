import { codenesBrand } from "@/content/brand-constants";
import type { PortfolioContent } from "@/content/types";

export type OrganizationJsonLd = {
  "@context": "https://schema.org";
  "@type": "Organization";
  name: string;
  url: string;
  email?: string;
  sameAs: string[];
};

export function organizationUrl(): string {
  return `https://${codenesBrand.domain}`;
}

export function buildOrganizationJsonLd(
  content: PortfolioContent,
): OrganizationJsonLd {
  const sameAs = [content.contact.linkedinUrl, content.contact.githubUrl];

  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: content.brand.name,
    url: organizationUrl(),
    ...(content.contact.email ? { email: content.contact.email } : {}),
    sameAs,
  };
}
