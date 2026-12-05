# QA e segurança (T5): relatório

Data: 2026-12-05. Alvo: `out/` gerado com `NEXT_PUBLIC_SITE_URL=https://portfolio.codenes.com.br`, servido em localhost:4010 (já parado, porta 4011 também). Sem commit, sem correção de código.

## Veredito inicial: REPROVADO (ver reteste ao final: APROVADO) (sem falha crítica; 2 altas e 2 médias a corrigir antes do commit)

Nenhuma falha crítica de segurança no site em si (`out/`). Os bloqueios são de higiene do repositório (dado pessoal prestes a ser commitado) e de dependência. Corrigidos os itens A1, A2, M1 e M2, a reavaliação é rápida.

## Falhas

| # | Sev. | Onde | Como reproduzir | Correção sugerida |
|---|---|---|---|---|
| A1 | Alta | `docs/GT-FORM-2026-0216.pdf` (certificado, dado pessoal) | `git status` mostra `docs/` como não rastreado e `git check-ignore` não o ignora. Um `git add .` ou `-A` da T7 o commita. Não está em `public/` nem em `out/` (verificado). | Mover para fora do repo (ou ignorar `docs/*.pdf` no `.gitignore`) antes de qualquer commit. Remover a referência ao arquivo em `docs/perfil.md`. |
| A2 | Alta | Número de WhatsApp pessoal (`número omitido`) em `propostas.md:23` (não rastreado, não ignorado) e **no histórico git** (commits antigos com `wa.me/…`) | `grep -n 5588 propostas.md`; `git log --all -p \| grep wa.me`. Não há remote ainda. | Não commitar `propostas.md` (apagar ou ignorar). Antes de publicar o repositório no GitHub/Cloudflare, publicar a partir de um repo novo (sem o histórico) ou reescrever o histórico. O site em `out/` não contém o número (verificado). |
| M1 | Média | `npm audit --omit=dev`: `next@16.4.2` (7 avisos moderados; correção em 16.5.0, fora do range) | `npm audit --omit=dev` | Atualizar o Next para 16.5.x e rodar de novo testes e build. Pelo tipo de site (export estático, sem edge, sem `use cache`, sem otimização de imagem) o risco real é baixo, mas o alerta vai aparecer no GitHub/Cloudflare. |
| M2 | Média | Menu mobile (`components/layout/MobileMenu.tsx`) | Em 320/390 px: abrir o menu e clicar em "Projetos": a página rola, mas o painel continua aberto (`aria-expanded=true`) e cobre o conteúdo. `Esc` também não fecha. | Fechar o menu ao clicar num link e ao apertar `Esc`; devolver o foco ao botão. |
| B1 | Baixa | `npm audit` completo: 12 avisos (3 críticos em `tinypool`/`cross-spawn`, 9 moderados) | Só devDependencies (vitest, ferramentas). Não vão para `out/`. | `npm audit fix` e checar testes. Não bloqueia sozinho. |
| B2 | Baixa | `docs/perfil.md` e `TASKS.md` | Usam "Wesley Nunes Lima", contra o pedido de usar só "Nunes", e citam o PDF. Se `docs/` for commitado num repo público, o nome completo aparece. | Mimi decide o que entra no commit. |
| B3 | Baixa | `public/_headers` | Sem CSP e sem HSTS (o script inline do tema impede CSP estrito sem hash). | Opcional: CSP com hash do script inline; HSTS ligado no painel do Cloudflare. Não pude testar os headers na hospedagem real (servidor local não aplica `_headers`). |
| B4 | Baixa | SEO | Sem `og:title`, `og:image` ou `twitter:*`; sitemap sem `x-default` (o HTML tem). `public/index.html` tem canonical relativo (`/pt`) e `noindex`, ok para redirect; `_redirects` é 302 (ok enquanto o idioma padrão puder mudar). | Opcional. |
| B5 | Baixa | Conteúdo | Itens do currículo antigo ainda sem confirmação do dono: Analista de suporte na SI Informática (2016, Limoeiro do Norte), UNIASSELVI 2024–2026. | Confirmar com o dono antes de publicar. |

## O que foi testado e passou

**Qualidade**
- `npm test`: 15 arquivos, 44 testes, verde. `npm run lint` sem avisos. `npx tsc --noEmit` sem erros. `npm run build` com a URL de produção: sucesso, rotas `/pt`, `/en`, `robots.txt`, `sitemap.xml`.

**Conteúdo (nada inventado)**
- Sem métricas, níveis de proficiência ou certificações além do PDF (nome, IEL Ceará, 96 h, set–nov/2026, emitido em 25/11/2026 e módulos conferem com o que foi relatado do PDF; o PDF em si não foi reaberto por mim).
- Afirmações dos projetos conferidas nos repositórios públicos: Vitest com testes nos 3; `deploy.yml` e wrangler (Cloudflare) no Recorta34; `docs/openapi.yaml` no InHouseBank; Recorta34 processa no navegador (descrição de produto, não verificada no código).
- Links: 3 URLs de projeto, 3 repositórios, org e `github.com/codenes-labs` respondem 200. LinkedIn devolve 999 a robôs (bloqueio do LinkedIn): não verificado; abrir à mão. `portfolio.codenes.com.br` ainda devolve 525 (esperado, domínio ainda não conectado).
- FilaFlow sem link, só "Em desenvolvimento / Em breve". Marca só Codenes / codenes.com.br; sem "codeness" ou "codenis". O nome visível é só "Nunes".

**Segurança**
- Sem segredos no código nem no histórico (busca por chaves, tokens, `.env`, `.pem`). `.env*` ignorado, `.env.example` só com a URL pública.
- PDF não está em `public/` nem em `out/` (`find`, e um teste cobre `public/`). Sem arquivos `.map` em `out/`.
- Links externos: todos com `target=_blank rel="noopener noreferrer"`.
- Script inline do tema: só lê `localStorage` e a classe `dark`, sem entrada do usuário, sem `eval`.
- Dados pessoais no HTML: apenas nome "Nunes", e-mail, LinkedIn, GitHub e foto. Sem telefone, sem WhatsApp. A foto `nunes.webp` (31 KB) não tem metadados EXIF/GPS (busca por strings). O e-mail aparece em claro e no JSON-LD: aceito por ser público de propósito. O JSON-LD usa `Organization` com o e-mail do dono; está coerente com a marca.
- Sem formulário, sem backend, sem middleware: sem superfície de injeção, IDOR, CSRF, SSRF ou rate limit para testar.
- `_headers`: `nosniff`, `Referrer-Policy`, `X-Frame-Options: DENY`, `Permissions-Policy`. Corretos como escritos.

**Acessibilidade (axe-core 4.x, WCAG 2.0/2.1/2.2 A/AA + best-practice, em pt e en, claro e escuro)**
- 0 violações nas 4 combinações. Landmarks (`header`, `nav`, `main`, `footer`), uma `h1`, hierarquia h2/h3, `lang` correto (`pt-BR`/`en`), `alt="Nunes"` na foto, links "abre em nova aba" para leitor de tela, "Pular para o conteúdo" funcional.
- Contraste medido pelo axe (130 elementos por tema): menor razão 4,99:1 no claro (botão branco sobre `#B8501A`) e 6,15:1 no escuro. Todos passam AA. Dois elementos ("Nunes" e "Engenheiro de IA" no cabeçalho, sobre fundo translúcido) o axe não consegue calcular (gradiente): conferidos na captura, legíveis; não medidos por ferramenta.
- Teclado: ordem de Tab lógica; anel de foco de 2 px visível em todos os elementos testados (`#B8501A` no claro, `#F0924F` no escuro, ambos acima de 3:1 contra o fundo).
- Clique real: botão "Copiar e-mail" mostra "Copiado" na região `aria-live` e volta ao normal em ~2,5 s. O conteúdo da área de transferência não pôde ser lido (permissão do navegador), então a cópia em si não foi comprovada. Menu mobile abre/fecha pelo botão (ver M2 para o que falta). Alternância de tema persiste em `localStorage`.

**Responsivo**
- 320, 390, 768 e 1280 px, em pt e en, claro e escuro: sem rolagem horizontal (`scrollWidth == clientWidth`), nenhum alvo de toque menor que 24 px em 390 px, layout conferido em captura nas larguras 390 (claro) e 1280/768 (por medição). A inspeção visual completa de todas as seções em todas as larguras não foi feita; só medição e capturas do topo.

**SEO**
- Canonical, `hreflang` pt-BR/en/x-default no HTML; `sitemap.xml` com `/pt` e `/en` e alternates; `robots.txt` com `Allow: /` e sitemap com o domínio certo. Título e descrição por idioma.

## Sem cobertura (não aprovo no escuro nestes pontos)
- Headers e redirect `/`→`/pt` na hospedagem real (Cloudflare Pages): só testáveis depois do deploy.
- LinkedIn (bloqueio a robôs), conteúdo real da área de transferência, leitor de tela real, dispositivo móvel real, Safari/Firefox (só Chromium).
- Build no Cloudflare com download das fontes do Google (depende de rede).

## Reavaliação
Basta o Zeca corrigir M1 e M2, e a Mimi/dono resolver A1 e A2 (arquivos fora do commit; histórico limpo antes de publicar). Depois disso rodo de novo só: `npm audit --omit=dev`, o menu mobile e `git status`.

---

## Reteste (2026-12-05, após correções do Zeca): APROVADO

Todos os itens reprovados foram corrigidos. A1, A2, M1 e M2 estão **fechados**. Sem falha crítica, alta ou média abertas.

| # | Resultado | Evidência |
|---|---|---|
| A1 PDF | Fechado | `find` por `*.pdf` fora de `node_modules/.git/.next`: nenhum. `out/` sem PDF. `.gitignore` tem `*.pdf` e `docs/*.pdf`. `git status` sem PDF. |
| A2 WhatsApp | Fechado no working tree | `propostas.md` não existe mais no repo; grep recursivo pelo número e por `wa.me` (exceto specs que o proíbem) sem ocorrências. O número **continua no histórico git antigo**: antes de publicar, usar um repositório novo sem esse histórico (registrado em `docs/deploy.md`). Condição para a publicação, não para o commit local. |
| M1 Next | Fechado | `next` e `eslint-config-next` em 16.5.0; `npm audit --omit=dev`: 0 vulnerabilidades. |
| M2 Menu | Fechado | Clique real em 320 e 390 px, pt e en: botão abre; `Esc` fecha e o foco fica no botão; clicar em link fecha o painel e rola para a seção; `Esc` com foco num link do menu devolve o foco ao botão. Sem rolagem horizontal. |

Regressão: `npm test` 16 arquivos / 47 testes, `npm run lint`, `npx tsc --noEmit` e `npm run build` (com a URL de produção, Next 16.5.0) verdes. axe-core: 0 violações em pt/en, claro/escuro; sem estouro horizontal; captura em 390 px (escuro) sem mudança visual. Servidores 4010 e 4011 parados.

Itens baixos que seguem abertos (não bloqueiam): B1 (audit completo só em devDependencies), B2 (nome completo em `docs/`), B3 (sem CSP/HSTS), B4 (sem tags `og:`), B5 (confirmar SI Informática e UNIASSELVI com o dono). Sem cobertura: headers e redirect só no deploy real, LinkedIn (bloqueia robôs), conteúdo copiado pelo botão, celular e leitor de tela reais.
