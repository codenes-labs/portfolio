# Portfólio — Wesley Nunes Lima

Portfólio estático de Analista de QA. Next.js 16 (App Router) + TypeScript + Tailwind, conteúdo bilíngue (`/pt`, `/en`).

Arquitetura em [docs/arquitetura.md](docs/arquitetura.md). Princípios em [docs/principios.md](docs/principios.md). Estado em [docs/estado-atual.md](docs/estado-atual.md).

## Desenvolvimento

### Dev Container (recomendado)

Abra a pasta no VS Code/Cursor e escolha **Dev Containers: Reopen in Container**. O container instala as dependências e sobe o Next em http://localhost:3000.

### Docker Compose

```bash
make env-example
make docker-dev
```

### Host (Node 22)

```bash
make install
make dev
```

`make help` lista todos os atalhos.

## Qualidade

```bash
make ci
```

Roda lint, testes e build, a mesma sequência do GitHub Actions.

### Testes E2E (Playwright)

```bash
npx playwright install chromium   # só na primeira vez
make e2e
```

Gera o site estático em `out/`, serve com `serve` na porta 4010 e roda os cenários em Chromium (desktop e celular de 375 px). O código fica em `e2e/` (arquivos `*.e2e.ts`; o Vitest não os lê). `make ci` não roda o E2E. No GitHub Actions, o job `e2e` roda depois do build e antes do deploy.

## Preview local do build estático

```bash
make preview      # build + servidor em http://localhost:4010
```

## Deploy

- Push em `master`: `.github/workflows/deploy.yml` (lint → testes → build → deploy no Cloudflare).
- Outras branches e PRs: `.github/workflows/developer.yml` (lint → testes → build, sem deploy).

Secrets necessários em **Settings → Secrets and variables → Actions**:

| Secret | Uso |
|---|---|
| `CLOUDFLARE_API_TOKEN` | Token com permissão para editar Workers |
| `CLOUDFLARE_ACCOUNT_ID` | ID da conta Cloudflare |

Passo a passo e domínio em [docs/deploy.md](docs/deploy.md).

## Estrutura de pastas

| Pasta | Papel |
|---|---|
| `app/` | Rotas Next.js (`[locale]/page.tsx`), layout, `sitemap.ts`, `robots.ts` |
| `components/` | Interface (seções, cabeçalho, rodapé, UI) |
| `content/` | Textos tipados: `pt.ts`, `en.ts`, `types.ts` |
| `domain/` | Regras puras (i18n, SEO, navegação, tema, contato) |
| `delivery/` | Metadata e JSON-LD para as rotas |
| `spec/` | Testes Vitest |
| `public/` | Foto, `_headers`, `_redirects`, `index.html` |
| `.devcontainer/`, `.docker/` | Dev Container e Docker Compose de desenvolvimento |
| `docs/` | Arquitetura, princípios, estado, specs, sprints, deploy, QA, decisões |

## Agents (Claude Code e Cursor)

- `AGENTS.md`: instruções canônicas; `CLAUDE.md` apenas importa esse arquivo.
- Specs em `docs/specs`, sprints em `docs/sprints`, fila em `TASKS.md`.

## Dados pessoais

O certificado (PDF) fica fora do repositório (`*.pdf` está no `.gitignore`). O telefone consta só nos dois PDFs do currículo, por decisão do dono; não copiar para outros arquivos, páginas ou metadados.
