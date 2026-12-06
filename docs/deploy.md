# Deploy — Cloudflare (exportação estática)

Site estático (`output: "export"` em `next.config.ts`). Domínio de publicação: **portfolio.codenes.com.br** (a raiz `codenes.com.br` fica para o projeto da marca).

## Build

```bash
npm ci
NEXT_PUBLIC_SITE_URL=https://portfolio.codenes.com.br npm run build
```

- Saída: pasta `out/` (HTML, `_next/`, `sitemap.xml`, `robots.txt`, `_redirects`, `_headers`).
- O build baixa as fontes do Google (Syne, Figtree, JetBrains Mono) em tempo de build: precisa de internet. Se falhar com erro de `next/font/google`, rode de novo.
- `NEXT_PUBLIC_SITE_URL` define canonical, hreflang, `sitemap.xml` e `robots.txt`. Sem ela, o build usa `http://localhost:3000` (não publicar assim).

## Deploy automático (GitHub Actions → Cloudflare)

Mesmo padrão dos outros projetos Codenes. Repositório: https://github.com/codenes-labs/portfolio

- `.github/workflows/deploy.yml`: a cada push em `master` roda lint → testes → build → deploy (`wrangler deploy`). Também manual (`workflow_dispatch`).
- `.github/workflows/developer.yml`: outras branches e pull requests rodam lint, testes e build, sem deploy.
- Branch de publicação: `master`, igual aos outros projetos Codenes.
- Secrets do repositório (já criados pelo dono): `CLOUDFLARE_API_TOKEN` e `CLOUDFLARE_ACCOUNT_ID`. O job de deploy falha com mensagem clara se algum estiver vazio.
- `NEXT_PUBLIC_SITE_URL=https://portfolio.codenes.com.br` está no passo de build do workflow (é uma URL pública, não é segredo). Não precisa criar variável no GitHub nem no Cloudflare.
- `wrangler.jsonc`: site estático servido como Worker com static assets (`out/`). O campo `name` (`portfolio`) **tem de ser igual ao nome do Worker já criado no Cloudflare e vinculado ao subdomínio**; se for diferente, o deploy cria outro Worker sem o domínio.
- O token precisa de permissão para editar Workers (modelo "Edit Cloudflare Workers").

## Comportamento

- `/` abre `public/index.html` (meta refresh) e `_redirects` manda `/` → `/pt` (302). Páginas: `/pt` e `/en`.
- `_headers`: `X-Content-Type-Options`, `Referrer-Policy`, `X-Frame-Options`, `Permissions-Policy`. Sem CSP por enquanto (o tema usa um script inline pequeno).
- Sem servidor, sem middleware, sem variáveis secretas. Nada sensível no repositório; `.env*` está no `.gitignore` (só `.env.example`).
- O PDF do certificado **não** é publicado (dado pessoal).

## Verificação local

```bash
npm test && npm run lint && npx tsc --noEmit && npm run build
npx serve out -l 4010   # abrir /pt e /en
```

## Antes de publicar o repositório no GitHub

O histórico git antigo contém um número de telefone pessoal (commits da fase de vendas). **Antes de publicar este repo no GitHub, use um repositório novo sem o histórico antigo.** Não commitar PDFs nem arquivos de propostas: `*.pdf` está no `.gitignore` e os arquivos privados ficam fora do repo.

## Currículo (PDF)

O botão de currículo (ver e baixar) usa o arquivo do idioma da página e só aparece se ele existir em `public/` no build:

- pt: `public/curriculo-wesley-nunes.pdf`
- en: `public/curriculo-wesley-nunes-en.pdf`

O telefone consta nesses PDFs de propósito, por decisão do dono, e **só neles**: não replicar em mais nenhum lugar (HTML, `content/`, sitemap, JSON-LD, docs). Endereço não pode constar. Cidade e UF podem. Sem o arquivo do idioma, o botão fica oculto naquele idioma.

Para atualizar:

1. Edite o currículo em Markdown (fonte privada, fora do repo).
2. Gere o PDF a partir de um HTML simples: uma coluna, Arial, sem tabelas, imagens ou ícones, A4, 1 a 2 páginas, `<title>` "Currículo - Wesley Nunes Lima" (en: "Resume - Wesley Nunes Lima"). Por exemplo, com o Chrome ou Edge: `--headless --no-pdf-header-footer --print-to-pdf=arquivo.pdf pagina.html`.
3. Extraia o texto do PDF e confirme: texto selecionável, conteúdo igual à fonte, telefone presente só nos PDFs, sem `wa.me` nem link de WhatsApp, fonte embutida.
4. Copie para `public/` com os dois nomes acima. O `.gitignore` só abre exceção para esses dois nomes, e `npm test` falha se o telefone aparecer em qualquer outro arquivo do repo ou do `out/`.
5. Rode `npm test`, `npm run lint`, `npx tsc --noEmit` e `npm run build`, e faça um commit `feat(curriculo): ...`.
