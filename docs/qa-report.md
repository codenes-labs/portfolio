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

---

## Rodada 3 (2026-12-05): 6 commits locais 538fc83..4fe7583, antes do push: APROVADO

Sem falha crítica, alta ou média bloqueante. Os itens abaixo são baixos ou decisões do dono.

**Verde:** `npm test` (18 arquivos, 59 testes), `npm run lint`, `npx tsc --noEmit`, `npm run build` (URL de produção), `npm audit --omit=dev` com 0 vulnerabilidades. `git status` limpo.

**Commits:** os 6 têm mensagem Conventional Commits clara e um assunto cada: docs(design), fix(i18n), feat(hero), feat(content), feat(certificacao), feat(curriculo). Em cada commit, testes (47, 48, 48, 52, 54, 59) e lint passam. O `tsc` por commit não pôde ser conferido num worktree isolado (faltam os tipos gerados pelo Next), mas o `tsc` do HEAD passa.

**Idioma e tema (cliques reais, claro e escuro, PT→EN e EN→PT, 1280 px):** o tema (`data-theme` e `localStorage`) e a posição de rolagem (1800 e 2200 px) se mantêm ao trocar o idioma; o `<html lang>` muda; amostragem por quadro mostra a rolagem parada, sem animação. O botão de tema funciona antes e depois da troca e persiste após recarregar. Também funciona trocando o idioma pelo menu mobile.

**Menu mobile (320 px, pt e en):** abre; `Esc` fecha e devolve o foco ao botão; clicar num link fecha e rola até a seção; sem rolagem horizontal.

**Acessibilidade e contraste:** axe-core 0 violações em pt/en, claro e escuro. Contraste mínimo medido 4,99:1 (claro) e 6,15:1 (escuro), incluindo a seção escura do Hero (AA). Só os 2 textos da marca no cabeçalho, sobre fundo translúcido, o axe não consegue medir (conferidos na captura). Um único `h1`.

**Layout (/pt e /en, 320/390/768/1280, claro e escuro):** sem rolagem horizontal, nenhum texto cortado, fonte mínima de 12 px, foto carrega (800 px nativos). Conferi por captura o Hero (320, 768 e 1280), Experiência (390), Projetos (390, escuro): sem sobreposição nem corte. Certificação, Stack e Contato conferidos por medição e pelo texto renderizado, sem captura individual.

**Conteúdo contra o que o dono informou:** InseminaAI "em desenvolvimento", registro e controle de inseminações bovinas para inseminadores autônomos; InHouseBank controle pessoal em caixinhas, "não é banco nem meio de pagamento"; Recorta34 foto 3x4 pronta para imprimir no navegador; FilaFlow em desenvolvimento, fila por prioridade com projetos e Pomodoro, sem link. As stacks conferem com os repositórios públicos (React, TypeScript, Vite, Tailwind, `pg`, Neon, JWT, Vitest). PHP 5.6 para 8.3.36 (em andamento) como informado. Experiência só da Excellent Sistemas. UNIASSELVI sem "cursando" nem previsão.

**Dados pessoais e segredos:** nenhum PDF no repositório nem em `out/`; nenhum telefone ou WhatsApp no código nem em `out/` (só as menções textuais em docs e specs que proíbem esses dados). O botão de currículo não aparece em `out/pt.html` nem em `out/en.html`, pois o arquivo não existe. `.gitignore`: `*.pdf` e `docs/*.pdf` ignorados, com exceção só para `public/curriculo-wesley-nunes.pdf` (confirmado com `git check-ignore`). Nenhum segredo no diff dos 6 commits.

### Achados desta rodada
| # | Sev. | Onde | Achado |
|---|---|---|---|
| R1 | Baixa (decisão do dono) | Formação e certificação | A UNIASSELVI aparece só com o curso, sem "incompleto". Um recrutador pode ler como graduação concluída. Sugestão: "(incompleto)" ou "trancado", se o dono quiser. |
| R2 | Baixa | Cards InseminaAI e FilaFlow | "Em desenvolvimento" aparece duas vezes (selo e fim do texto). |
| R3 | Baixa | Hero no mobile | O nome aparece duas vezes seguidas (sobre a foto e no título). |
| R4 | Baixa | Projetos | A introdução diz "com código aberto", mas o FilaFlow não tem repositório público. |
| R5 | Baixa | Commit a94324e | O commit do Hero também reescreve a Experiência e renomeia seções em vários componentes. Funciona, mas é menos atômico que os demais. |
| R6 | Info | Testes | O harness de clique do navegador centraliza o botão de tema ao clicar e desloca a rolagem; com clique por coordenadas a rolagem não muda. Não é bug do site. |

**Sem cobertura:** o botão de currículo com o PDF presente (só os testes unitários cobrem); celular e leitor de tela reais; LinkedIn (bloqueia robôs); conteúdo copiado pelo botão copiar; headers do deploy real; Safari e Firefox. Servidores 4010 e 4011 parados.

---

## Rodada 4 (2026-12-05): commits 503bd1a, 7be941f e b18b046 (Stack ampliada): APROVADO

Sem falha crítica, alta ou média. Só itens baixos.

**Verde:** `npm test` (18 arquivos, 59 testes), lint, `tsc`, build com a URL de produção, `npm audit --omit=dev` com 0 vulnerabilidades, árvore limpa. Os 3 commits têm mensagem Conventional Commits e um assunto cada: 503bd1a e 7be941f mexem só no texto (2 arquivos de conteúdo cada); b18b046 reúne a Stack (componente, conteúdo pt/en, registro de ícones e testes). O `git log origin/master..HEAD` mostra 11 commits porque a referência local `origin/master` está desatualizada (o fetch falha neste ambiente); os outros 8 já foram enviados, segundo a Mimi. Só os 3 acima são novos.

**Stack, comparada com a lista do dono:** todos os itens estão presentes (GCP, IA, Docker, contêineres, Kanban, Go, Node.js/TypeScript, PHP, Flutter, Delphi, Playwright, Bruno, Bitvise, AnyDesk, Excel, MySQL Workbench, Firebird, MySQL, PostgreSQL, Git, GitHub, automação de testes com Python), mais os já confirmados (Kubernetes, SonarQube, Linux, SDD, Claude Code, Cursor, Lovable, Codex, Java). Dados: PostgreSQL primeiro. Grupo de IA: IA, Claude Code, Codex, Cursor, Lovable, SDD, nessa ordem, em pt e en. Sem níveis, porcentagens, barras ou `progressbar` no DOM; a frase da Stack agora é "O que uso hoje e o que estou incorporando." (sem barras de nível). pt e en têm os mesmos grupos.

**Acessibilidade e contraste:** axe 0 violações em pt/en, claro e escuro. Contraste mínimo dentro da Stack: 5,15:1 (claro) e 6,15:1 (escuro), 43 textos medidos, nenhum incompleto. Os 22 ícones são decorativos (`aria-hidden`) e têm razão mínima de 5,9:1 (claro) e 6,9:1 (escuro) contra o fundo da tag.

**Aparência (captura):** 320 px escuro (Linguagens, Dados, IA, Cloud, Qualidade, Ferramentas, Incorporando), 768 px claro e 1280 px escuro em inglês: as tags quebram bem de linha, nada cortado, ícones visíveis no fundo escuro, 4 grupos principais em 2 colunas e 3 secundários em 3 colunas no desktop. 390 px conferido por medição (sem overflow, nenhuma tag cortada).

**Idioma, tema, menu:** com clique por coordenadas a 390 px, a posição de rolagem (2300 px) se mantém ao trocar PT→EN pelo menu e ao alternar o tema; o tema se mantém na troca. O menu fecha no clique do link e com `Esc` (foco volta ao botão).

**Dados e segredos:** nenhum PDF no repo nem em `out/`; nenhum telefone ou WhatsApp no código nem em `out/`; o botão de currículo continua fora do HTML (`out/pt.html`, `out/en.html`) porque o PDF não existe.

### Achados
| # | Sev. | Onde | Achado |
|---|---|---|---|
| S1 | Baixa | Stack, Linguagens | "Python" aparece como linguagem e também no item de testes. O dono falou só de "automação de testes com Python". Coerente, mas é uma leitura sobre o que ele disse; confirmar se quer Python em Linguagens. |
| S2 | Baixa | Stack, IA | "Inteligências artificiais" (plural) soa estranho em pt; "IA" ou "Inteligência artificial" seria mais natural. Em inglês está "Artificial intelligence". |
| S3 | Baixa | Stack | Parte das tags tem ícone e parte não (Playwright, Firebird, Lovable, Codex, Excel, Kanban, Bitvise), por não haver ícone no simple-icons. Visualmente aceitável. |
| S4 | Info | Harness | O clique do navegador por seletor centraliza o botão e desloca a rolagem; com coordenadas, a rolagem é preservada. Não é bug do site. |

**Sem cobertura:** botão de currículo com o PDF presente, celular e leitor de tela reais, LinkedIn, botão de copiar, headers do deploy real. Servidores 4010 e 4011 parados.

**Rodada 5 (2026-12-05), commit d9519ea (rodapé "Feito com ♥"): APROVADO.** Testes (60), lint, `tsc` e build verdes; só rodapé, conteúdo pt/en, tipos e 1 teste mudaram. axe 0 violações em pt/en, claro e escuro; coração laranja de acento com 7,3:1 a 8,1:1 e texto com 7,5:1 a 8,3:1 sobre o fundo escuro do rodapé; o glifo renderiza sólido (capturas 320 e 1280); o coração é `aria-hidden` e o leitor lê "Feito com amor" / "Made with love", sem duplicar.

---

## Rodada 6 (2026-12-05): commits beccd92 (botão do certificado) e 35788f0 (currículo em PDF): APROVADO

Sem falha crítica, alta ou média. Só itens baixos.

**Verde:** `npm test` (19 arquivos, 63 testes), lint, `tsc`, build com a URL de produção e `npm audit --omit=dev` com 0 vulnerabilidades. Os dois commits têm Conventional Commits e um assunto cada (certificado com 1 teste; currículo com os 2 PDFs, `.gitignore`, `docs/deploy.md` e testes).

**Certificado:** o botão "Ver certificado" / "View certificate" aponta para a página pública de verificação (responde 200), `target=_blank`, `rel="noopener noreferrer"`, texto "(abre em nova aba)" para leitor de tela, 48 px de altura, foco visível (2 px, `#B8501A` no claro e `#F0924F` no escuro). Clique real abriu a página em nova aba. O PDF do certificado não está no repo nem em `out/`.

**Currículo, ATS (extração de texto com pdf.js, 2 páginas A4 em cada PDF):** texto selecionável; uma coluna, ordem de leitura correta; acentos (ç, ã, é, ê, õ) corretos, sem caracteres quebrados; fonte Arial embutida; sem tabela, imagem ou ícone; títulos padrão (RESUMO/SUMMARY, EXPERIÊNCIA/EXPERIENCE, PROJETOS/PROJECTS, FORMAÇÃO/EDUCATION, CERTIFICAÇÕES/CERTIFICATIONS, COMPETÊNCIAS/SKILLS, IDIOMAS/LANGUAGES); datas em MM/AAAA (03/2025 – atual, 09/2026 – 11/2026, emitida em 25/11/2026); PHP 5.6 para 8.3.36. Comparado palavra por palavra com os `.md` aprovados: idêntico, exceto a linha de contato, que perdeu só o telefone (e-mail, LinkedIn e GitHub continuam). Os links dos projetos estão corretos (`inseminaai` com dois "a") e respondem 200 (verificados na rodada anterior).

**Currículo, privacidade:** nenhum telefone, código de área, fragmento do número, link `wa.me` ou menção a WhatsApp no texto extraído nem nos bytes brutos; sem XMP; metadados só com Título ("Currículo - Wesley Nunes Lima" / "Resume - Wesley Nunes Lima"), Creator do navegador e Producer Skia/PDF, sem campo autor. Permanece apenas "Limoeiro do Norte, CE" (cidade e UF, aceito pelo dono). Sem outros PDFs em `public/` ou `out/`; `.gitignore` ignora `*.pdf` com exceção só para os dois nomes (confirmado com `git check-ignore`).

**Currículo, visual:** renderizei cada página (pt e en) para imagem: layout limpo, margens normais, nada cortado, legível, cabeçalho em negrito, bullets simples.

**Botão do currículo:** em `/pt` aponta para o PDF pt e em `/en` para o PDF en; o PDF responde `application/pdf`. "Ver" abre em nova aba (`target=_blank`, `rel`); "Baixar" usa `download`, e o clique real salvou o arquivo com 91352 bytes (igual ao da pasta `public/`). Aparece no Hero e no Contato, nome acessível com tamanho do arquivo, 48 px, foco visível; sem o arquivo o botão some (teste do Zeca). axe 0 violações em pt/en, claro e escuro; contraste mínimo 5,15:1 (claro) e 6,15:1 (escuro). Com 4 botões no Hero: 320 px empilhados em coluna (280×48 cada), 1280 px em duas linhas, sem rolagem horizontal; vi capturas em 320 (escuro) e 1280 (claro).

### Achados
| # | Sev. | Onde | Achado |
|---|---|---|---|
| C1 | Baixa | PDF pt, fim da página 1 | O título "CERTIFICAÇÕES" fica sozinho no fim da página 1 e o conteúdo começa na página 2. No PDF em inglês o título acompanha o texto. Sugestão: quebra de página antes do título (`break-after: avoid`). |
| C2 | Baixa | PDFs | Falta o Codex nas ferramentas de IA do currículo (Cursor, Lovable, Claude Code), embora o site e o dono o listem. Decisão do dono; o texto é o dos `.md` aprovados. |
| C3 | Info | PDFs | Os links aparecem como texto; não confirmei se são clicáveis (anotações), o que não afeta o ATS. Os itens baixos antigos continuam (Lidero/Led, MongoDB sem "conceitos"). |

**Sem cobertura:** leitor de PDF de terceiros (ATS real), celular e leitor de tela reais, conteúdo copiado pelo botão copiar, headers do deploy real (só o servidor local). Servidores 4010 e 4011 parados.


## Rodada 7: botão só "Ver", telefone nos PDFs, formação pausada (2350f6a, 6187b3e, b37f3ca)

**Veredito: APROVADO** (HEAD b37f3ca, sem falha crítica, alta ou média). Política vigente por decisão do dono: telefone permitido só nos dois PDFs do currículo; proibido em HTML, sitemap, JSON-LD, `content/`, `docs/` e `out/` (fora dos PDFs); nenhum link `wa.me` nem WhatsApp.

**Verde:** `npm test` (72), lint, `tsc`, build com a URL de produção, `npm audit --omit=dev` (0). Três commits atômicos, Conventional Commits.

**Botão:** só "Ver currículo" / "View resume" (Hero e Contato), sem `download=` e sem "Baixar" no HTML. Clique real em `/pt` e `/en` abre o PDF do idioma em nova aba; `target=_blank`, `rel="noopener noreferrer"`, 48 px; PDF servido como `application/pdf`.

**PDFs (texto extraído com pdf.js):** 2 páginas cada, uma coluna, Arial embutida, acentos corretos, sem caracteres quebrados. O telefone aparece uma vez, na linha de contato, e os dígitos conferem com o PDF original. Texto igual aos `.md` atualizados (só diferem caixa alta dos títulos e marcadores de lista). Linha da UNIASSELVI (pausado / on hold) em FORMAÇÃO, antes do Ensino Médio Técnico. "CERTIFICAÇÕES" abre a página 2 junto do conteúdo (C1 da rodada 6 corrigido). Metadados: só título, Creator do navegador e Producer Skia; sem autor, sem XMP, sem WhatsApp. Renderizei e olhei as 4 páginas: layout limpo, sem cortes.

**Varredura de privacidade:** nenhum telefone, código de área, `wa.me` ou link de WhatsApp no repo nem em `out/` fora dos 2 PDFs (a única menção a "WhatsApp" em `out/` é a lista de user-agents do Next). Só há 2 PDFs em `public/` e em `out/`.

**Site:** cartão da UNIASSELVI com "Pausado" / "On hold" em pt e en, sem "cursando", previsão ou datas. axe 0 violações em pt/en, claro/escuro; contraste do selo OK. Sem rolagem horizontal em 320 e 1280; Hero com 3 botões cabe. Capturas vistas: 320 escuro (en), 1280 claro (en).

### Achados
| # | Sev. | Onde | Achado |
|---|---|---|---|
| D1 | Baixa | `components/sections/Certification.tsx`, cartão da UNIASSELVI | O ícone é um check em círculo (sinal de "concluído") ao lado de "Pausado". Sugestão: ícone neutro. |
| D2 | Baixa | PDF en, fim da página 1 | O primeiro item de Certificações é cortado entre as páginas ("design." sozinho no topo da página 2). Sugestão: `break-inside: avoid` nos itens. |
| D3 | Baixa | selo "Pausado" | Texto de 12 px; passa no contraste AA, mas é pequeno. |
| D4 | Info | `git status` | Os PDFs aparecem como modificados mesmo idênticos ao HEAD (mesmo md5): cache do git no `\wsl.localhost`. Nada a commitar. |

**Docs que contradizem a decisão (para a Mimi):** `README.md:78`, `docs/principios.md:4` e `docs/specs/SPEC-01-portfolio-engenheiro-ia.md:18` dizem que telefone/PDF ficam fora do repositório; `docs/CHANGELOG.md:18` fala em PDF "sem telefone"; `docs/design.md:127` proíbe telefone no currículo. `docs/deploy.md` já está atualizado.

**Sem cobertura:** leitor de PDF de terceiros (ATS real), celular e leitor de tela reais, headers do deploy real. O teste de política não lê o texto comprimido dos PDFs; que o telefone está neles foi confirmado por mim na extração. Aviso: o repo e o site são públicos, então o telefone fica exposto a qualquer pessoa que abra o PDF (decisão do dono). Servidores 4010 e 4011 parados.

**Rodada 8 (45ad598, 1b564f4, c080f83): APROVADO.** Corrigidos D1 (ícone de livro, neutro), D2 (item da certificação inteiro no topo da página 2, pt e en) e D3 (selo com 14 px). Test (72), lint, tsc e build verdes; axe 0 em pt/en, claro/escuro; sem overflow em 320 e 1280. PDFs com 2 páginas, telefone uma vez por PDF (dígitos conferem com o original), texto igual aos .md, sem autor nem XMP; nenhum telefone nem link wa.me no repo ou em out/ fora dos 2 PDFs.

**Rodada 9 (40fa368, f55ece2): APROVADO.** Ícone da aba: SVG e favicon.ico (16/32/48) legíveis em fundo claro e escuro, com o C creme e o ponto laranja do Codenes; out/ tem icon.svg e favicon.ico com as duas tags link rel=icon; o ícone teal antigo saiu. PDFs pt e en: 2 páginas, texto igual aos .md, resumo sem vaga-alvo nem lista de linguagens, sem cidade, telefone uma vez por PDF (dígitos conferem com o original) e em nenhum outro arquivo, sem autor nem XMP, Arial embutida; nenhum título fica sozinho no fim da página 1. Observação baixa: no PDF pt o item Estudos aplicados começa a página 2 separado do título Certificações, o que é aceitável. Test (72), lint, tsc e build verdes.

**Rodada 10 (4ef185d, f442e5c): APROVADO.** Stack: sem a tag de IA genérica, grupo Desenvolvimento assistido por IA (Claude Code, Codex, Cursor, Lovable) e SDD em Qualidade e processos, em pt e en; sem níveis nem porcentagens; axe 0 violações em pt/en, claro/escuro; sem overflow em 320 e 1280. PDFs pt e en: 2 páginas, texto igual aos .md, título do topo Desenvolvedor / Software Developer, sem Engenheiro de IA, Pleno, Júnior, cidade, Java, prompt ou OpenAI; telefone uma vez por PDF (dígitos conferem com o original) e em nenhum outro arquivo; sem autor nem XMP; nenhum título solto no fim de página (só o item Estudos aplicados abre a página 2 no pt e no en). Observações baixas: o site mantém Engenheiro de IA no topo e o currículo diz Desenvolvedor; o SDD fica em grupos diferentes no site e no currículo; Lidero/Led no presente e no passado para o mesmo incidente (pt Lidero, en Lead).
