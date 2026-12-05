import type { Metadata } from "next";

import type { PageMetadataSpec } from "@/domain/metadata/page-metadata";
import { getSiteUrl } from "@/domain/site/site-url";

export function toNextPageMetadata(spec: PageMetadataSpec): Metadata {
  return {
    metadataBase: new URL(getSiteUrl(process.env.NEXT_PUBLIC_SITE_URL)),
    title: spec.title,
    description: spec.description,
    alternates: {
      canonical: spec.canonicalPath,
      languages: spec.languages,
    },
  };
}
