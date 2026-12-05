# Arquitetura

Site estático em Next.js 16 (App Router), TypeScript e Tailwind, com conteúdo bilíngue (`/pt`, `/en`).

## Camadas (SDD)

| Camada | Pasta | Papel |
|---|---|---|
| Specification | `spec/` | Testes Vitest: regras de domínio e validação de conteúdo |
| Domain | `domain/`, `content/` | Regras puras (i18n, SEO, navegação, tema, contato) e textos tipados |
| Delivery | `delivery/`, `app/`, `components/` | Metadata, JSON-LD, rotas Next.js e interface |

## Publicação

- `next.config.ts` usa `output: "export"`: o build gera `out/`.
- `wrangler.jsonc` serve `out/` como Worker com static assets (`name: portfolio`).
- Deploy pelo GitHub Actions (`.github/workflows/deploy.yml`), a cada push em `master`.

## Desenvolvimento local

- Dev Container (`.devcontainer/`) com Docker Compose (`.docker/`): Next em `localhost:3000`.
- Sem container: Node 22 e `npm ci`.
- Variáveis de porta em `.docker/.env` (modelo em `.docker/.env.example`).
