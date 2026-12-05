# Changelog

## [Não publicado] — 2026-12-05

### Mudou
- Portfólio de Engenheiro de IA (Wesley Nunes Lima), substituindo o hub de serviços.
- Seções: Hero, Sobre, Experiência, Stack, Projetos (3 cards + FilaFlow em desenvolvimento), Certificação e Contato.
- Tema claro/escuro, troca de idioma pt/en, menu mobile.
- Exportação estática (`out/`) e deploy por GitHub Actions no Cloudflare.
- SEO: canonical, hreflang, sitemap, robots, JSON-LD.
- Estrutura igual à dos outros projetos: `.devcontainer/`, `.docker/`, `Makefile`, `docs/`.

### Removido
- Catálogo de serviços, rota `/servicos`, formulário de contato, WhatsApp e middleware.

### Corrigido (QA)
- PDF do certificado e arquivos com dados pessoais saíram do repositório (`.gitignore`).
- Menu mobile fecha ao clicar em link e com `Esc`, devolvendo o foco ao botão.
- `next` atualizado para 16.5.0; `npm audit --omit=dev` sem vulnerabilidades.
