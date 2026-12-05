import type { MetadataRoute } from "next";

import { locales } from "@/domain/i18n/locale";
import { buildPageMetadataSpec } from "@/domain/metadata/page-metadata";
import { getPublicPathnames } from "@/domain/seo/public-paths";
import { getSiteUrl } from "@/domain/site/site-url";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = getSiteUrl(process.env.NEXT_PUBLIC_SITE_URL);
  const { languages } = buildPageMetadataSpec("pt", "home");

  return locales.flatMap((locale) =>
    getPublicPathnames(locale).map((pathname) => ({
      url: `${siteUrl}${pathname}`,
      alternates: {
        languages: Object.fromEntries(
          Object.entries(languages)
            .filter(([key]) => key !== "x-default")
            .map(([key, path]) => [key, `${siteUrl}${path}`]),
        ),
      },
    })),
  );
}
