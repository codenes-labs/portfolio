import type { MetadataRoute } from "next";

import { getSiteUrl } from "@/domain/site/site-url";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  const siteUrl = getSiteUrl(process.env.NEXT_PUBLIC_SITE_URL);

  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
