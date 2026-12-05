# Changelog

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
- Botão de currículo escondido até existir `public/curriculo-wesley-nunes.pdf` sem telefone.
- Relatório de QA da rodada 2 em `docs/qa-report.md`.

### Removido
- Catálogo de serviços, rota `/servicos`, formulário de contato, WhatsApp e middleware.

### Corrigido (QA)
- PDF do certificado e arquivos com dados pessoais saíram do repositório (`.gitignore`).
- Menu mobile fecha ao clicar em link e com `Esc`, devolvendo o foco ao botão.
- `next` atualizado para 16.5.0; `npm audit --omit=dev` sem vulnerabilidades.
