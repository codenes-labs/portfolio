# Direção visual – Portfólio Wesley Nunes Lima (Engenheiro de IA)

Objetivo: recrutador entende em 10 s quem é, o que faz e vê provas (projetos no ar). Tom: técnico, sóbrio, sem cara de vendas. Página única, uma coluna de leitura, pt/en. **Mesma família visual do site Codenes** (repo `codenes-tech/codenes`, `src/styles.css`).

## 1. Tema
- **Claro quente por padrão** (igual ao Codenes), com **alternância claro/escuro** no header (ícone lua) e respeito a `prefers-color-scheme` na 1ª visita; salvar em `localStorage`; script inline no `<head>` contra flash.
- Wordmark **"Codenes."** (Syne 800, ponto laranja) no header e footer.
- Tokens via CSS vars + `@theme` do Tailwind 4, com os nomes do Codenes: `background, foreground, card, muted, muted-foreground, primary, primary-foreground, border, ring, ink, ink-foreground, ink-muted`.

## 2. Paleta (herdada do Codenes; ajustada só onde falhava AA)
| Token | Claro | Escuro | Uso |
|---|---|---|---|
| `--background` | `#FBF9F5` | `#1C1A17` | fundo |
| `--card` | `#FFFFFF` | `#25221F` | cards, header |
| `--muted` | `#F3EFE8` | `#2C2925` | faixas alternadas, tags |
| `--border` | `#E8E2D9` | `rgb(255 255 255 / 10%)` | divisórias |
| `--foreground` | `#26211C` (~15:1) | `#F2EEE8` (~14:1) | texto |
| `--muted-foreground` | `#6B635A` (~5.5:1) | `#B3AAA0` (~7.5:1) | texto secundário |
| `--primary` (laranja) | `#B8501A` (~4.8:1 no fundo; branco sobre ele ~5:1) | `#F0924F` (~7:1) | botão primário, links, ponto da marca |
| `--primary-foreground` | `#FFFFFF` | `#1C1A17` | texto no botão |
| `--ink` | `#1E1B18` | `#120F0D` | faixas escuras (Projetos/Contato) |
| `--ink-foreground` / `--ink-muted` | `#F7F4EE` / `#B3AAA0` | igual | texto nas faixas ink |
| `--status`* | `#8A5A00` | `#FBBF24` | selo "Em desenvolvimento" |
| `--ring` | `#B8501A` | `#F0924F` | foco |

Atenção: o laranja do Codenes (`oklch(.64 .16 45)`, ~#D9692B) com texto branco dá ~3,6:1 e **reprova AA** em texto pequeno. No portfólio usar o laranja mais fundo acima em botões e links; o laranja vivo fica só em elementos grandes/decorativos (ponto da marca, sublinhado). Substitui a paleta teal/âmbar anterior. Sem gradientes chamativos.

## 3. Tipografia (Syne + Figtree, como no Codenes)
- **Syne** 800 (`--font-display`): wordmark, H1, H2 (largo e pesado = identidade). **Figtree** 400/500/600 (`--font-body`): corpo, botões, nav.
- **JetBrains Mono** (`--font-mono`*) só para rótulos de seção ("01 · SOBRE": caixa alta, tracking .12em, cor `--primary`), tags de stack, e-mail/URLs.
- Escala (mobile → desktop): H1 `2.5rem → 4.5rem`/1.05, tracking -0.02em · H2 `1.875rem → 3rem`/1.1 · H3 `1.125rem → 1.25rem`, Figtree 700 · corpo `1rem → 1.0625rem`/1.65 · texto corrido máx. `65ch`. Syne é larga: conferir quebra de "Wesley Nunes Lima" em 320 px.

### 3.1 Foto do Wesley
- Origem: `src/assets/foto_nunes.jpg` no repo `codenes-tech/codenes` (copiar para `public/`, converter para WebP/AVIF ~800×1000, `next/image`, `alt="Wesley Nunes Lima"`). Foto confirmada pelo Wesley no chat.
- Uso na **Sobre**, como no Codenes: card retrato 4:5, raio `1.5rem`, nome em Syne branco e "Engenheiro de IA" sobre gradiente `ink` a 80% embaixo (garante AA do texto sobre foto). Desktop: foto 5 col + texto 7 col; mobile: foto no topo, máx. 22rem.
- Hero sem foto (o nome grande em Syne já é o impacto); opcional miniatura redonda de 56 px ao lado do cargo.

## 4. Grid e espaçamento
- Container `max-w-5xl` (64rem), padding lateral `1.25rem` (mobile) / `2rem` (≥md).
- Escala base 4 px; seções `py-16` (mobile) / `py-24` (desktop); título → conteúdo `mb-10`.
- Cards: 1 col (<640) · 2 col (≥640), `gap-5`; stack: `flex-wrap gap-2`.
- Raio: `0.75rem` cards (`--radius` do Codenes), botões em pílula `999px`, tags `0.5rem`. Sombra só no claro (`0 1px 2px rgb(38 33 28 / .06)`); no escuro, borda.

## 5. Estrutura e hierarquia por seção
Header fixo: wordmark "Codenes." à esquerda; links âncora (Sobre, Stack, Projetos, Contato), seletor pt/en e botão de tema à direita, mais um botão pílula laranja "Contato" (no lugar de "Orçamento"). Mobile: menu com `aria-expanded`.

1. **Hero** (~85vh, alinhado à esquerda, fundo `--background`): rótulo mono "ENGENHEIRO DE IA" → H1 "Wesley Nunes Lima" (Syne gigante, ponto laranja no fim) → 1 frase de valor (≤2 linhas, do content) → linha mono "DBA | Qualidade de Engenharia e Automação · Excellent Sistemas" → CTAs: **primário** "Ver projetos" (`#projetos`, pílula laranja), **secundário** "Contato" (`#contato`, pílula contorno).
2. **Sobre** (fundo `--background`): foto (§3.1) + H2 + 1–2 parágrafos curtos. Abaixo, **5 diferenciais** (Banco de dados, Qualidade/QA, Segurança, DevOps, Dev com IA): ícone linear 24 px + H3 + 1 linha. Sem números nem métricas inventados.
3. **Stack** (faixa `--muted`): H2 + grupos com subtítulo mono ("Linguagens", "IA", "Qualidade e infra"). Cada item é uma **tag** (borda, texto mono), sem barra/percentual/estrela. Java e ferramentas de IA aparecem iguais às demais, sem nível. Só o que o content afirmar.
4. **Projetos** (faixa escura `--ink`, como a seção Serviços do Codenes; maior peso visual): H2 + 4 cards (§6) + link "Ver todos os repositórios no GitHub (codenes-labs) ↗".
5. **Certificação** (`--background`): H2 + um cartão horizontal: ícone, nome do curso (Full Stack), emissor, data se confirmados. O PDF tem dado pessoal: link só se o Wesley autorizar. Campo pendente não aparece vazio: omitir a linha.
6. **Contato** (`--background`): H2 + frase curta + **e-mail em destaque** (mono, grande, botão copiar com feedback "Copiado") + LinkedIn e GitHub como pílulas de contorno com ícone (padrão dos botões LinkedIn/Instagram do Codenes). Sem formulário.
7. **Footer** (`--ink`): "Codenes." + © ano · codenes.com.br, `--ink-muted`.

## 6. Cards de projeto (sobre fundo ink: card `#26231F`, borda `rgb(255 255 255/10%)`)
Estrutura: nome (H3) · selo de status · descrição 2–3 linhas (só fatos) · tags (máx. 4) · rodapé com ações.
- **No ar** (InseminaAI, InHouseBank, Recorta34): selo "No ar" (ponto + texto), ação primária "Abrir projeto ↗" (`target=_blank rel="noopener noreferrer"`), secundária "Código" se houver repo. Card todo clicável por link esticado (`::after`) no título.
- **Em desenvolvimento** (FilaFlow): selo `--status` "Em desenvolvimento", **sem link ao vivo**, sem botão, texto "Em breve". Borda tracejada, texto em opacidade total (não usar `opacity` baixa).
- **Hover** (só "No ar"): borda → `--primary`, translateY(-2px), 150 ms. **Foco**: anel 2 px `--ring`, offset 2 px. **Ativo**: translateY(0).
- Sem skeleton (conteúdo estático). `published` falso → card não renderiza; lista vazia → só o link ao GitHub.
- `prefers-reduced-motion`: sem translate/transições de transform.

## 7. Responsivo (mobile first)
- <640: 1 coluna, CTAs empilhados em largura total (48 px), menu hambúrguer, diferenciais 1 col.
- ≥640: cards 2 col, CTAs lado a lado, diferenciais 2 col.
- ≥1024: Sobre com foto ao lado do texto, diferenciais 3 col (3+2), menu completo.
- Sem scroll horizontal em 320 px; testar 320, 768, 1280.

## 8. Acessibilidade (WCAG 2.2 AA)
- Contrastes da §2 calculados à mão; Tuco valida com ferramenta. Estado nunca só por cor (selo tem texto + ponto).
- Alvos ≥ 44×44 px; foco sempre visível; ordem de tab = ordem visual.
- Landmarks `header`, `nav aria-label`, `main`, `section aria-labelledby`, `footer`; link "Pular para o conteúdo".
- `lang` correto; seletor de idioma com `aria-current`. Botão de tema com `aria-pressed` e rótulo. Links externos com "(abre em nova aba)" em `sr-only`. Ícones decorativos `aria-hidden`; botão copiar anuncia em `aria-live="polite"`.
- Scroll suave só com `prefers-reduced-motion: no-preference`; `scroll-margin-top` = altura do header.

## 9. Remover do visual atual
- Catálogo/lista de serviços, preços, pacotes, "faturamento", "vendas", CTAs de "Orçamento"/WhatsApp (inclusive o botão flutuante de chat), selos de garantia, depoimentos genéricos, FAQ comercial.
- Rota `/servicos` e seus links no menu e no sitemap.
- Teal e âmbar do portfólio anterior (volta ao laranja Codenes).
- Barras/percentuais de habilidade, contadores e métricas sem fonte.
- Ilustrações/ícones de "loja/negócio". Marca sempre "Codenes" (nunca Codeness/codenis).

## 10. Ordem sugerida ao Zeca
1. Tokens, fontes e toggle de tema. 2. Header/Footer/Container. 3. Hero. 4. Projetos. 5. Sobre (com foto) e Stack. 6. Certificação e Contato. 7. Responsivo e a11y (§8).
Componentes: `ThemeToggle`, `SectionHeading`, `Tag`, `StatusBadge`, `ProjectCard`, `DifferentialItem`, `CopyEmail`, `PortraitCard`.

---

## 11. Revisão rodada 2 (feedback do Wesley) – substitui o que conflitar acima

### 11.1 Bug: trocar idioma rola a página e perde o tema (causa provável + correção)
Causa: `components/layout/LocaleSwitcher.tsx` usa `<Link href="/pt|/en">`. É uma navegação para outra rota (`app/[locale]/layout.tsx` renderiza `<html>` por idioma), então (a) o Next volta ao topo da página e, com `scroll-behavior: smooth` em `globals.css`, isso aparece como rolagem animada; (b) o React reaplica o `className` do `<html>` e apaga a classe `dark` que o script/`ThemeToggle` adicionou, por isso a cor do tema muda. Não confirmado em navegador, só lido no código.
Correção (Zeca):
1. `LocaleSwitcher`: `scroll={false}` no `Link` e preservar a posição/seção: guardar `window.scrollY` (ou o `location.hash`) antes e restaurar após a troca, com `behavior: "instant"` (não animar).
2. Manter a classe do tema fora do alcance do React: no `<html>`, não depender de `className` para `dark`; aplicar o tema também com atributo `data-theme` + script no `<head>` rodando a cada navegação, ou reaplicar `dark` num `useEffect` no `ThemeToggle`/layout após mudar de rota. Teste: ativar escuro → trocar PT↔EN → continua escuro e na mesma seção.
3. Teste manual em 390 px e 1280 px, nos dois sentidos (PT→EN e EN→PT).

### 11.2 Primeira tela "vazia": Hero + Sobre viram uma seção só
- Seção única **"Início"** com fundo `--ink` (escuro nos dois temas, como a faixa Serviços do Codenes; texto `--ink-foreground`), no lugar do Hero branco.
- Desktop ≥1024: 2 colunas. Esquerda (7 col): rótulo mono "ENGENHEIRO DE IA" → H1 **"Wesley Nunes"** (Syne, ponto laranja `--ink-accent`) → frase de valor → 3 linhas curtas de hard/soft skill (abaixo) → CTAs: "Ver projetos" (laranja), "Contato" (contorno claro), **"Currículo"** (contorno com ícone de download). Direita (5 col): retrato 4:5 (`PortraitCard`, raio 1.5rem, nome sobre gradiente) com leve brilho radial laranja a 10% atrás.
- Mobile: foto primeiro (máx. 16rem, centralizada), depois texto; CTAs empilhados.
- Sem altura de 85vh: `min-h` ~ 70vh no máximo, para a próxima seção já aparecer na dobra.
- Nome: no site público usar **"Wesley Nunes"** (sem "Lima"), no H1, na legenda da foto, no `<title>` e metadados. "Nunes" fica só como tratamento informal.
- Remover a seção Sobre separada e o item "Sobre" do menu (âncora vira `#inicio`; menu: Experiência, Stack, Projetos, Certificação).

### 11.3 Diferencial: hard skills + postura (não só soft skills)
Manter os 5 cards técnicos (Banco de dados, Qualidade, Segurança, DevOps, Dev com IA) e adicionar um 6º bloco/linha **"Como eu trabalho"** com os fatos dados pelo Wesley, sem inventar números:
- Comprometimento e dedicação.
- Respondo rápido a mensagens.
- Gosto de cobrar e acompanhar para resolver de forma ágil.
Layout: grid 3×2 no desktop (6 cards) ou 5 cards + 1 faixa larga "Como eu trabalho" em `--muted`. Texto final fica com o Zeca/Teco no content (pt/en).

### 11.4 Experiência (só a Excellent Sistemas, com destaques)
- Remover o card "Analista de suporte – SI Informática" (a experiência de dev aparece no GitHub).
- Um único cartão grande, fundo `--card`: cargo, empresa, período (mar. 2025 — atual), Curitiba. Abaixo, lista de destaques com ícone de check (fatos do Wesley, redação final no content):
  1. Um dos primeiros a implementar a estrutura SDD e a trabalhar com agentes de IA na empresa.
  2. Responsável pela migração de um monólito PHP legado, de uma versão muito antiga para uma mais nova.
  3. Testes durante a migração.
  4. Organização do monólito para rodar em contêineres (Docker) no GKE, no GCP.
- Não incluir métricas ("tempo recorde" etc.) sem número verificável; se o Wesley quiser, ele fornece o fato exato.

### 11.5 Formação junto com Certificação
- Seção **"Formação e certificação"**: coluna única de 2 cartões lado a lado (≥768) ou empilhados: (a) Certificação FullCycle/Geração Tech (já existente, com módulos) em destaque; (b) Formação UNIASSELVI – Análise e Desenvolvimento de Sistemas, 2024–2026, cartão menor. O bloco "Formação" sai da Experiência (hoje fica quebrado em 2 colunas). UNIASSELVI e SI Informática ainda aguardam confirmação do Wesley: confirmar antes de manter.

### 11.6 Currículo (ver e baixar)
- Botão "Ver currículo" / "View resume" no Início e no Contato: abre o PDF do idioma da página (`public/curriculo-wesley-nunes.pdf` ou `-en.pdf`) em nova aba. Não há botão de download. Rótulo acessível com aviso de nova aba e tipo do arquivo.
- Dependência: o Wesley precisa enviar o PDF do currículo; não publicar o PDF da certificação. O telefone pode constar nos dois PDFs do currículo, por decisão do dono; ele não entra em HTML, JSON-LD, sitemap, `content/` nem docs. Endereço e CPF ficam fora de tudo. Se não houver arquivo, o botão não renderiza.

### 11.7 Ordem final das seções
Header → **Início** (ink) → **Experiência** → **Stack** → **Projetos** (ink) → **Formação e certificação** → **Contato** → Footer. Alternar fundo claro/escuro para dar ritmo e acabar com o excesso de branco; rótulos mono numerados 01–05.

### 12. Ícone (favicon) da aba
Hoje `app/icon.svg` é o ícone teal antigo (resto da fase de vendas). Troca: **"C" creme sobre quadrado grafite com ponto quadrado laranja**, o mesmo "Codenes." do wordmark, que reconhece a marca mesmo em 16 px. Fundo `#1E1B18` (`--ink`), C `#F7F4EE`, ponto `#D9692B` (laranja vivo, ok porque é decorativo). SVG pronto em `docs/assets/icon.svg`: o Zeca copia para `app/icon.svg` e regenera o `app/favicon.ico` (32×32) a partir dele, e confere a aba em claro e escuro.
