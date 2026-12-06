# Princípios

1. **Conteúdo honesto.** Só dados confirmados pelo Wesley em `docs/perfil.md`. Sem métricas, níveis de tecnologia, descrições de projeto ou certificação inventados.
2. **Sem dado pessoal além do público.** Nome, e-mail, LinkedIn, GitHub e foto já aprovada. Certificado (PDF) fica fora do repositório (`.gitignore`). O telefone consta só nos dois PDFs do currículo, por decisão do dono; em HTML, JSON-LD, sitemap, `content/` e docs ele não entra.
3. **Specs antes do código.** Cada mudança de comportamento tem spec em `docs/specs/` e teste Vitest antes da implementação.
4. **Site estático.** Sem servidor, sem middleware, sem segredos no runtime. Saída em `out/`.
5. **Marca Codenes.** Escrever sempre `Codenes` e `codenes.com.br`.
6. **Histórico limpo na publicação.** Não publicar o histórico antigo do repositório local (tem dado pessoal).
7. **Commits pequenos e em Conventional Commits** (`feat`, `fix`, `docs`, `ci`, `chore`, `refactor`).
