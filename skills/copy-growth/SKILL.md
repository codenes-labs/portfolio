---
name: copy-growth
description: >-
  Write Codenes sales copy for conversion and revenue: hook, value, CTA, honest
  proof. Use when changing headlines, service taglines, CTAs, or marketing terms.
---

# Copy de growth — Codenes

Use when editing public copy (`content/pt.ts`, `content/en.ts`) or sales helpers.

Brand: **Codenes** · **codenes.com.br**. Never **Codeness**.

## When to apply

- Hero hook / value proposition
- Service taglines
- CTAs (primary contact, secondary GitHub/LinkedIn)
- Proof / cases

## Steps

1. Keep the six terms in the positioning (pt and en): marketing digital, copywriting, SEO, growth, conversão, faturamento (or English equivalents).
2. Every page: hook → value → proof (or honest empty slot) → CTA.
3. Proof `outcome` is `null` or contains `[preencha` until Wesley publishes a real number. Never invent revenue metrics.
4. Run `spec/content/sales-copy.spec.ts` and `spec/domain/content/published-proof.spec.ts`.

## Do not

- Invent ISO certifications, client names, or faturamento figures.
- Put WhatsApp or extra PII into headlines.
- Write exploit/pentest steps. Leak tests are defensive only (fields in mailto, unpublished proof hidden).
