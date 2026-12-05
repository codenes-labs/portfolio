import type { Metadata } from "next";

import { buildPageMetadata } from "@/delivery/next/build-page-metadata";
import type { Locale } from "@/domain/i18n/locale";
import type { PageKey } from "@/domain/metadata/page-metadata";

export function buildHomePageMetadata(
  locale: Locale,
  page: PageKey = "home",
  pathname: string = "/",
): Metadata {
  return buildPageMetadata(locale, page, pathname);
}
