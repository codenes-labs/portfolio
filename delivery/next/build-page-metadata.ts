import type { Metadata } from "next";

import type { Locale } from "@/domain/i18n/locale";
import {
  buildPageMetadataSpec,
  type PageKey,
} from "@/domain/metadata/page-metadata";
import { toNextPageMetadata } from "@/delivery/next/page-metadata";

export function buildPageMetadata(
  locale: Locale,
  page: PageKey,
  pathname: string = "/",
): Metadata {
  const spec = buildPageMetadataSpec(locale, page, pathname);
  return toNextPageMetadata(spec);
}
