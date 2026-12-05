# TASKS — Portfólio Engenheiro de IA (Wesley Nunes)

Fonte de verdade da fila. Histórico do hub de serviços: `tasks-hub-servicos-ARQUIVO.md`.
Responsáveis: **Zeca** (código), **Tuco** (QA/segurança, revisão), **Pipa** (visual), **Mimi** (docs/commits), **Wesley** (DNS, GitHub e conteúdo).
Dados do Wesley: `docs/perfil.md`. Marca: **Codenes** / **codenes.com.br** (nunca Codeness/codenis).

## Na fila

### T6 — Conectar o domínio no Cloudflare
- **Responsável:** Wesley
- **Descrição:** Criar o projeto Pages, conectar o repositório e apontar `portfolio.codenes.com.br` (passos em `docs/deploy.md`).
- **Entrega:** domínio respondendo com o site.
- **Critério de pronto:** HTTPS ativo e página abrindo em `/pt` e `/en`.

### T8 — Publicar no GitHub
- **Responsável:** Wesley (cria o repo); Mimi (push)
- **Descrição:** Criar repositório novo, **sem o histórico antigo** (o histórico tem o telefone pessoal). Push da branch `main` com o commit local.
- **Entrega:** URL do repositório.
- **Critério de pronto:** repo público ou privado criado; `git log` remoto sem commits antigos.

### T9 — Variáveis de ambiente no Cloudflare Pages
- **Responsável:** Wesley
- **Descrição:** Criar as variáveis do projeto Pages (ambiente Production): `NEXT_PUBLIC_SITE_URL=https://portfolio.codenes.com.br` e `NODE_VERSION=22`.
- **Entrega:** variáveis salvas no painel.
- **Critério de pronto:** novo build usa a URL de produção (canonical e hreflang com `portfolio.codenes.com.br`).

## Em andamento

_Nenhuma._

## Em revisão (Tuco)

_Nenhuma._

## Concluídas

- T1 a T5: conteúdo, direção visual, layout, deploy estático e QA. QA aprovado pelo Tuco após correções.
- T7: documentação atualizada (README, CHANGELOG, decisões) e commit local.

Histórico anterior no arquivo.
