# SPEC-01 — Portfólio de Engenheiro de IA

## Objetivo

Site estático em pt e en que apresenta o Wesley Nunes Lima para vagas de Engenheiro de IA e desenvolvimento.

## Requisitos

1. Seções: Hero, Sobre, Experiência, Stack, Projetos, Certificação e Contato.
2. Projetos com link real: InseminaAI, InHouse Bank, Recorta34. FilaFlow aparece como "em desenvolvimento", sem link.
3. Stack sem barras de nível. Java e demais tecnologias de IA ficam como "a incluir".
4. Tema claro/escuro e troca de idioma pt/en. Menu mobile fecha com clique e com `Esc`.
5. `/` redireciona para `/pt`. Canonical e hreflang usam `NEXT_PUBLIC_SITE_URL`.

## Critérios de aceite

- `npm test`, `npm run lint` e `npm run build` passam.
- Nenhum PDF de certificado ou `.env` no repositório.
- O telefone consta só nos dois PDFs do currículo (decisão do dono). Não entra em HTML, JSON-LD, sitemap ou docs.
- QA do Tuco aprovado (`docs/qa-report.md`).
