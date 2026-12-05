# Tasks sequenciais — Codenes

Fonte: `propostas.md` + `state.md`. Fluxo: `.cursor/skills/planejamento-tasks/SKILL.md`.

**Regra:** uma task por vez. Terminar (a→f) e atualizar `state.md` antes da próxima.

Marca: **Codenes** / **codenes.com.br**. Nunca Codeness.

---

### Task 1 — Trava de marca e domínio (domínio puro) ✅
- **Do:** Função/invariante: conteúdo público usa só `Codenes` e `codenes.com.br`.
- **Depends on:** none.
- **Test first (a):** `spec/domain/brand/brand-guard.spec.ts` — `assertPublicBrand(content)` rejeita `Codeness` e `codeness.com.br`; aceita `codenes.com.br`.
- **Implement (b):** `domain/brand/assert-public-brand.ts`; chamar a partir do spec de conteúdo existente.
- **Security (e):** o mesmo teste é o check de phishing/typosquat no copy (vazamento de marca falsa).
- **Clean code (f):** um módulo, nomes em inglês, sem regex espalhada na UI.
- **Done when:** `npm test` verde.

### Task 2 — Contrato de copy de vendas (tipos + conteúdo) ✅
- **Do:** Modelo de gancho, proposta de valor, CTAs primário/secundário, prova (slots honestos) em pt/en, com os termos marketing digital, copywriting, SEO, growth, conversão, faturamento.
- **Depends on:** Task 1.
- **Test first (a):** `spec/content/sales-copy.spec.ts` — pt e en têm os seis termos; prova sem número inventado (`outcome` null ou texto com `[preencha]`).
- **Implement (b):** `content/types.ts`, `content/pt.ts`, `content/en.ts`.
- **Security (e):** nenhum dado extra de contato além dos campos já públicos.
- **Clean code (f):** copy só em `content/`; tipos explícitos; pt/en mesma forma.
- **Done when:** testes de conteúdo verdes; copy ainda pode não estar no layout.

### Task 3 — Hero / catálogo (front) ✅
- **Do:** Home mostra gancho + valor + CTA; métricas sem mentir.
- **Depends on:** Task 2.
- **Test first (a):** spec de conteúdo ou helper `getHubCtas(content)` (primário contato, secundário GitHub) em `spec/domain/content/hub-ctas.spec.ts`.
- **Implement (b):** `CatalogHero.tsx`, `content` hub/hero.
- **Security (e):** CTA não inclui currículo público; WhatsApp só o número já em `contact`.
- **Clean code (f):** hero não duplica strings; lê `content`.
- **Done when:** `npm test` + olhar `/pt` no browser.

### Task 4 — Cards e páginas de serviço (front) ✅
- **Do:** Tagline + gancho de conversão na lista e na página `/servicos/[id]`; ficha inalterada em honestidade (fora do escopo).
- **Depends on:** Task 3.
- **Test first (a):** `spec/domain/service/service-sales-fields.spec.ts` — cada serviço tem `tagline` não vazio; nenhum serviço inventa ISO/certificação.
- **Implement (b):** `ServiceCatalog.tsx`, `ServiceDetailView.tsx`, textos de serviço.
- **Security (e):** páginas não vazam e-mail interno além de `contact.email`.
- **Clean code (f):** um visual helper já existe (`service-visual.ts`); não copiar classes mágicas.
- **Done when:** `/pt/servicos/databases` conferido no browser.

### Task 5 — Sobre + bloco de prova (front) ✅
- **Do:** Sobre com soft skills; seção de prova/cases com lista vazia ou `published: false` até o Wesley preencher.
- **Depends on:** Task 4.
- **Test first (a):** `hasVisibleProof(content)` false enquanto cases não publicados — `spec/domain/content/published-proof.spec.ts`.
- **Implement (b):** tipo `ProofItem`, `AboutHub` ou bloco irmão; não inventar faturamento.
- **Security (e):** cases não publicados não aparecem no HTML público (mesmo teste que projects).
- **Clean code (f):** reutilizar o padrão `published` dos projects.
- **Done when:** `/pt#about` no browser; lista oculta se vazia.

### Task 6 — Contato: CTA primário/secundário (front) ✅
- **Do:** Um CTA primário (WhatsApp ou e-mail) e secundário (LinkedIn); assunto do form alinhado a serviço/vaga.
- **Depends on:** Task 5.
- **Test first (a):** `spec/domain/contact/primary-cta.spec.ts` — `getPrimaryContactHref(contact)` usa só campos preenchidos.
- **Implement (b):** `Contact.tsx`, talvez helper em `domain/contact/`.
- **Security (e):** teste de que o href WhatsApp é só dígitos do `whatsapp` conhecido; nada de token.
- **Clean code (f):** helper puro no domain; UI fina.
- **Done when:** `/pt#contact` no browser.

### Task 7 — Mailto sem vazamento (estrutura / “back-end” de contato) ✅
- **Do:** `buildMailtoUrl` só inclui nome, e-mail remetente, assunto, mensagem, destino `contact.email`.
- **Depends on:** Task 6.
- **Test first (a):** estender `spec/domain/contact/build-mailto-url.spec.ts` — body não contém whatsapp, github, nem headers extras.
- **Implement (b):** `domain/contact/build-mailto-url.ts` se faltar restrição.
- **Security (e):** este **é** o teste tipo pentest defensivo da superfície de form (vazamento de PII).
- **Clean code (f):** um payload tipado; sem concatenar objetos inteiros.
- **Done when:** `npm test` verde.

### Task 8 — SEO on-page (delivery) ✅
- **Do:** Title/description únicos pt/en na home e serviços; um h1; termos naturais; sem stuffing.
- **Depends on:** Task 7.
- **Test first (a):** `spec/domain/metadata/page-metadata.spec.ts` (e spec de serviço) — title contém Codenes, não Codeness; description com intenção.
- **Implement (b):** `domain/metadata/page-metadata.ts`, `delivery/next/*`, headings nos componentes.
- **Security (e):** metadata não inclui WhatsApp/telefone se não for desejado no snippet.
- **Clean code (f):** builders no domain; app só chama delivery.
- **Done when:** `npm test` + `npm run build`.

### Task 9 — JSON-LD Organization (delivery) ✅
- **Do:** JSON-LD da Codenes com domínio correto e mesmos links públicos.
- **Depends on:** Task 8.
- **Test first (a):** `spec/domain/seo/organization-jsonld.spec.ts` — `@type` Organization; `url` `https://codenes.com.br` ou site canônico; **não** `codeness.com.br`.
- **Implement (b):** `domain/seo/organization-jsonld.ts` + inject no layout.
- **Security (e):** JSON-LD não lista campos de contato além dos públicos; sem email interno extra.
- **Clean code (f):** JSON gerado no domain, serializado na delivery.
- **Done when:** view-source da home tem script type=application/ld+json.

### Task 10 — Sitemap e robots (delivery) ✅
- **Do:** `sitemap` + `robots.txt` com locales e serviços; curriculo omitido ou noindex se continuar privado.
- **Depends on:** Task 9.
- **Test first (a):** `spec/domain/seo/public-paths.spec.ts` — lista de paths públicos não inclui `/curriculo` enquanto `showResumeInNavigation` é false.
- **Implement (b):** `app/sitemap.ts` / `robots.ts` via helper de paths.
- **Security (e):** path privado do currículo não entra no sitemap (informação que o Wesley quer sob demanda).
- **Clean code (f):** uma função `getPublicPathnames(content)`.
- **Done when:** `npm run build`.

### Task 11 — Inventário de dados públicos (segurança transversal) ✅
- **Do:** Spec único que lista o que pode vazar no bundle: email, whatsapp, urls sociais, foto.
- **Depends on:** Task 10.
- **Test first (a):** `spec/content/public-pii.spec.ts` — só esses campos; github/instagram/linkedin URLs esperadas; nenhum `sk-` / `api_key` / `.env`.
- **Implement (b):** ajustar content se o teste achar lixo; não adicionar PII nova.
- **Security (e):** este é o pentest de vazamento do vibe-code.
- **Clean code (f):** allowlist em um só arquivo de spec.
- **Done when:** `npm test` verde.

### Task 12 — Skills copy-growth e seo-onpage (portátil) ✅
- **Do:** Criar `skills/copy-growth/SKILL.md` e `skills/seo-onpage/SKILL.md` (+ espelho `.cursor/skills/`) alinhados ao PROMPT.
- **Depends on:** Task 11.
- **Test first (a):** `spec/content/sales-copy.spec.ts` (da Task 2) continua verde — invariante dos seis termos antes de documentar o processo.
- **Implement (b):** os dois `SKILL.md` e cópia em `.cursor/skills/`.
- **Security (e):** skills descrevem só testes defensivos de vazamento, nunca exploit.
- **Clean code (f):** mesmo texto nos dois lugares ou um aponta o outro.
- **Done when:** arquivos criados; `npm test` verde.

### Task 13 — Deploy checklist (quando o Wesley pedir “subir”)
- **Do:** `NEXT_PUBLIC_SITE_URL=https://portfolio.codenes.com.br`; DNS Cloudflare; sem secrets no client.
- **Depends on:** Task 12 + Wesley DNS.
- **Test first (a):** `spec/domain/site/site-url.spec.ts` — normalize URL de produção sem trailing slash; recusar host `codeness.com.br`.
- **Implement (b):** env de hospedagem; não commitar `.env` real.
- **Security (e):** `.gitignore` cobre `.env`; spec de site-url.
- **Clean code (f):** um `getSiteUrl`; `.env.example` só com URL pública.
- **Done when:** URL no ar + Wesley conferiu.

---

**Próxima: Task 13** (deploy) quando o Wesley pedir DNS. Código de `getSiteUrl` + recusa de `codeness.com.br` já no repo.
