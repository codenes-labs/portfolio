---
name: seo-onpage
description: >-
  Codenes on-page SEO: unique titles, one h1, JSON-LD, sitemap, no brand typosquat.
  Use when changing metadata, headings, sitemap, robots, or structured data.
---

# SEO on-page — Codenes

Use when changing titles, descriptions, headings, JSON-LD, sitemap, or robots.

Brand: **Codenes** · **codenes.com.br**. Never **Codeness** / `codeness.com.br`.

## When to apply

- `domain/metadata/page-metadata.ts` and service metadata
- Home / service `h1`
- Organization JSON-LD
- `app/sitemap.ts` / `app/robots.ts`

## Steps

1. Unique title and description per page, pt and en. Intent in the copy; no keyword stuffing.
2. One `h1` per page. `h2`/`h3` for sections.
3. Canonical + hreflang via existing metadata builders. Absolute URLs from `getSiteUrl`.
4. JSON-LD Organization uses `https://codenes.com.br` and the same public links — no extra emails, no unpublished resume path.
5. Sitemap lists `getPublicPathnames` only. Resume stays out while `showResumeInNavigation` is false.
6. Run `spec/domain/metadata/page-metadata.spec.ts`, `spec/domain/seo/organization-jsonld.spec.ts`, `spec/domain/seo/public-paths.spec.ts`.

## Do not

- Put WhatsApp/phone in meta snippets unless Wesley asks.
- Index `/curriculo` while it is private.
- Describe attacks or exploits. Security here is leak prevention (typosquat host, extra PII in JSON-LD).
