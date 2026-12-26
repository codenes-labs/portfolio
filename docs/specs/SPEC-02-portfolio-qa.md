# SPEC-02 — Portfólio de Analista de QA

Branch: `feat/portfolio-qa`. Versão anterior guardada na tag `portfolio-ia-v1` (commit `f15ed63`).

## Objetivo

Apresentar o Wesley Nunes como Analista de QA, para o link seguir junto com o currículo em vagas de QA. O visual não muda (cores, fontes, layout, tema claro/escuro, foto, idiomas pt/en). Mudam o conteúdo, a ordem das informações e o que for preciso para isso funcionar.

## Regras de conteúdo

1. Não inventar nada: número, projeto, ferramenta ou nível de conhecimento.
2. Os textos do dono entram como foram enviados. Se um texto não couber no layout, avisar o dono em vez de reescrever.
3. SonarQube foi implantado pelo dono e não está em uso hoje. Nunca dizer que é usado no dia a dia.
4. O telefone não aparece em nenhum arquivo de texto, só nos PDFs do currículo (`spec/privacy/phone-policy.spec.ts`).
5. Toda mudança em pt tem a equivalente em en.
6. Sem nível de conhecimento nem métrica inventada.

## Requisitos (etapa 1: conteúdo)

### R1. Cargo e Hero
- `person.role`: pt "Analista de QA" / en "QA Analyst".
- `hero.subtitle`, `hero.roleLine` e três `hero.highlights` nos textos do dono (pt e en).

### R2. Experiência
- Cargo: pt "DBA com atuação em QA" / en "DBA working in QA".
- Local: pt "Curitiba, PR (remoto)" / en "Curitiba, PR, Brazil (remote)". Período não muda.
- Seis itens (pt e en) substituem os quatro atuais.

### R3. Meu diferencial
- Mantém os quatro ids, nesta ordem: `quality`, `databases`, `ai-dev`, `devops`.
- Títulos e textos do dono (pt e en).

### R4. Como eu trabalho
- Dois itens: "Falha bem descrita" e "Perto do time" (pt e en), no texto do dono.

### R5. Stack
- Intro: pt "Ferramentas e tecnologias com que trabalho." / en "Tools and technologies I work with."
- Ordem dos grupos: `quality`, `languages`, `data`, `cloud`, `ai`, `tools`.
- `quality` com `emphasis: "primary"` e `ai` com `emphasis: "secondary"`.
- `quality` (Testes e qualidade / Testing and quality): Playwright, Bruno, Insomnia, K6, Vitest, Swagger, SonarQube, Automação de testes com Python.
- `languages` (Tecnologias dos projetos que testo / Technologies in the projects I test): TypeScript, Node.js, PHP, Delphi, Go, Python, Flutter. Sai Java.
- `data`: SQL Server, PostgreSQL, MySQL, Firebird. Sai MySQL Workbench.
- `cloud`: acrescenta GitHub Actions; os demais ficam.
- `ai` e `tools` não mudam.
- Ícones só os que já existem no registro (`domain/stack/stack-icon-registry.ts`). Sem ícone, só o texto.

### R6. Projetos
- Ordem dos cards: InHouseBank, Recorta34, InseminaAI, FilaFlow.
- Intro: pt "Projetos meus, com código aberto e testes automatizados que você pode conferir no GitHub." / en "My own projects, open source, with automated tests you can check on GitHub."
- Campo opcional `testing` em `ProjectItem` e rótulo "Como é testado" / "How it is tested" no card.
- `testing` só para projetos com repositório público, com frase conferida no repositório e aprovada pelo dono antes de fechar. FilaFlow fica sem.
- Vitest entre as quatro primeiras tecnologias dos projetos que têm testes (o card mostra só as quatro primeiras).

### R7. Contato e formulário
- Contato: pt "Está contratando para QA? Fale comigo." / en "Hiring for QA? Get in touch."
- Formulário Freelancer: "Qualidade e testes" passa a ser a primeira opção de serviço.

### R8. SEO e textos de apoio
- Descrição pt: "Portfólio de Wesley Nunes, Analista de QA. Testes manuais, automação E2E com Playwright, testes de API e de carga."
- Descrição en: "Portfolio of Wesley Nunes, QA Analyst. Manual testing, E2E automation with Playwright, API and load testing."
- Buscar no projeto inteiro "Engenheiro de IA", "Engenharia de IA", "AI Engineer" e "AI Engineering" (metadados, JSON-LD, `README.md`, `AGENTS.md`, `docs/perfil.md`, comentários em `content/types.ts`) e atualizar.
- Não reescrever o histórico (`docs/CHANGELOG.md`, `docs/sprints/`, SPEC-01). A mudança é registrada em `docs/CHANGELOG.md`.

### R9. Currículo
- O PDF novo (`public/curriculo-wesley-nunes.pdf`) é colocado pelo dono. Não gerar nem editar PDF.
- Lembrar o dono de trocar `public/curriculo-wesley-nunes-en.pdf` (ainda com foco em IA) antes de publicar.

### R10. Testes do próprio portfólio
- Atualizar `spec/content/portfolio-content.spec.ts` (cargo, ordem dos diferenciais, grupos da stack, Java, itens da experiência, linha de cargo, ordem dos projetos).
- Renomear `spec/content/ai-pivot-copy.spec.ts` para `spec/content/qa-copy.spec.ts` e ajustar.
- Ajustar os de metadados, stack, projetos e formulário que quebrarem.
- Não afrouxar: `phone-policy.spec.ts`, `public-pii.spec.ts`, os de marca e as regras contra nível de conhecimento e métrica inventada.
- Novo teste: falha se "Engenheiro de IA", "Engenharia de IA", "AI Engineer" ou "AI Engineering" voltar ao conteúdo.
- Novo teste: campo `testing` (só em projetos com repositório público; FilaFlow sem o campo; renderizado no card).

## Critérios de aceite (etapa 1)

1. `make ci` passa (lint, testes e build).
2. `/pt` e `/en` têm a mesma estrutura.
3. Conferido no navegador, em 375 px e em desktop, nos temas claro e escuro, sem quebra nem corte de texto.
4. Só com a primeira tela aberta, fica claro em 5 segundos que o dono é QA.
5. O telefone não aparece em nenhum arquivo de texto.
6. SonarQube não é descrito como uso diário.
7. Resumo entregue ao dono: o que mudou, arquivo por arquivo, e o que ficou pendente.
8. Nada vai para `master` nem é publicado sem pedido do dono.

## Etapa 2 (só depois de aprovar a etapa 1)

Propor primeiro, em português, os cenários de uma suíte E2E com Playwright para o próprio site; implementar só depois da revisão do dono. Cenários previstos:

- `/` leva para `/pt`.
- A troca pt/en mantém a página.
- O tema claro/escuro funciona.
- O menu no celular abre e fecha, também com Esc.
- O botão de currículo abre o PDF.
- Os links dos projetos apontam para o endereço certo.
- O formulário Freelancer mostra erro quando falta um campo obrigatório.

Os testes devem rodar no GitHub Actions antes do deploy.
