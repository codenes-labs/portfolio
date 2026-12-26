# Changelog

## Testes E2E — 2026-12-26

### Adicionado
- Suíte E2E com Playwright em `e2e/` (Chromium, desktop e celular de 375 px) contra o build estático: raiz para /pt, troca de idioma, tema, menu e Esc no celular, currículo em PDF, links dos projetos, Freelancer (erro e Esc), ausência de telefone no HTML e sem rolagem lateral.
- Scripts `npm run test:e2e` e `make e2e`; `make ci` segue sem E2E.
- Job `e2e` no `deploy.yml` (depois do build, antes do deploy Cloudflare) e no `developer.yml`.

## Reposicionamento para QA — 2026-12-26

### Mudado
- Cargo de "Engenheiro de IA" para "Analista de QA" em Hero, metadados, contato, README, AGENTS e perfil. A versão de IA fica na tag `portfolio-ia-v1`.
- Experiência: cargo QA, sete destaques, linha do tempo (DBA mar. 2025 a mai. 2026, QA desde mai. 2026) e "Sede da empresa" para Curitiba.
- Stack: Qualidade e testes em primeiro; grupo de IA reduzido a "Agentes, skills e SDD" e Claude Code.
- Projetos: ordem InHouseBank, Recorta34, InseminaAI, FilaFlow; linha "Como é testado" nos três com repositório público.
- Freelancer: "Qualidade e testes" é a primeira opção e o padrão.
- Currículo em PT substituído (o PDF em EN continua antigo).

### Testes
- `ai-pivot-copy.spec.ts` virou `qa-copy.spec.ts`; novos testes impedem a volta do título de IA e cobrem o campo `testing`.

## Rodadas 3 a 7 — 2026-12-05

### Adicionado
- Botão "Ver certificado" / "View certificate" com link de verificação da certificação (abre em nova aba).
- Currículo em PDF, pt e en (2 páginas, uma coluna), linkados em "Ver currículo" / "View resume" no Hero e no Contato.
- Formação mostra a UNIASSELVI como "Pausado" / "On hold", sem "cursando", previsão ou datas.
- Stack ampliada em 7 grupos (linguagens, dados, IA e desenvolvimento assistido, cloud e DevOps, qualidade e testes, ferramentas, em incorporação).
- Rodapé "Feito com ♥" / "Made with ♥", com texto acessível "amor" / "love".

### Ícone e currículo (rodada 12)
- Ícone da aba: "C" creme sobre quadrado grafite com ponto laranja do Codenes (`app/icon.svg`, `app/favicon.ico`).
- Currículo em PDF com resumo e experiência reescritos; cidade removida do cabeçalho.

### Decidido pelo dono
- Telefone consta só nos dois PDFs do currículo. Não entra em HTML, JSON-LD, sitemap, `content/` nem docs.
- Botão "Baixar currículo" removido; fica só "Ver currículo".

### Corrigido
- Texto mais proativo em "Como eu trabalho".
- Frase sobre barras de nível removida da Stack.
- Título "CERTIFICAÇÕES" não fica mais sozinho no fim da página 1 do PDF.

## [Não publicado] — 2026-12-05

### Mudou
- Portfólio de Engenheiro de IA (Wesley Nunes Lima), substituindo o hub de serviços.
- Seções: Hero, Sobre, Experiência, Stack, Projetos (3 cards + FilaFlow em desenvolvimento), Certificação e Contato.
- Tema claro/escuro, troca de idioma pt/en, menu mobile.
- Exportação estática (`out/`) e deploy por GitHub Actions no Cloudflare.
- SEO: canonical, hreflang, sitemap, robots, JSON-LD.
- Estrutura igual à dos outros projetos: `.devcontainer/`, `.docker/`, `Makefile`, `docs/`.

### Rodada 2 (6 commits, 538fc83..4fe7583)
- Idioma e tema: trocar PT/EN mantém o tema e a posição de rolagem, sem rolagem animada.
- Hero e Sobre unidos em uma seção escura com retrato; nome exibido "Wesley Nunes".
- Bloco "Como eu trabalho"; experiência só na Excellent Sistemas (PHP 5.6 para 8.3.36, em andamento).
- Formação ao lado da certificação; descrições dos quatro projetos conferidas com o dono.
- Botão de currículo escondido até existir o PDF do currículo em `public/`.
- Relatório de QA da rodada 2 em `docs/qa-report.md`.

### Removido
- Catálogo de serviços, rota `/servicos`, formulário de contato, WhatsApp e middleware.

### Corrigido (QA)
- PDF do certificado e arquivos com dados pessoais saíram do repositório (`.gitignore`).
- Menu mobile fecha ao clicar em link e com `Esc`, devolvendo o foco ao botão.
- `next` atualizado para 16.5.0; `npm audit --omit=dev` sem vulnerabilidades.
