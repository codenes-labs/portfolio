import { codenesBrand } from "@/content/brand-constants";
import { stackGroupsPt } from "@/content/stack-skills";
import type { PortfolioContent } from "@/content/types";

export const contentPt: PortfolioContent = {
  brand: {
    name: codenesBrand.name,
    domain: codenesBrand.domain,
    portfolioSiteUrl: codenesBrand.portfolioSiteUrl,
  },
  person: {
    fullName: "Wesley Nunes",
    role: "Analista de QA",
    location: "Brasil",
    photoPath: "/nunes.webp",
  },
  contact: {
    email: "wesleynunes.dev@gmail.com",
    linkedinUrl: "https://www.linkedin.com/in/wesleynuneslima/",
    githubUrl: "https://github.com/codenes-labs",
    repositoriesUrl: "https://github.com/orgs/codenes-labs/repositories",
  },
  nav: {
    experience: "Experiência",
    stack: "Stack",
    projects: "Projetos",
    certification: "Formação",
    contact: "Contato",
  },
  hero: {
    eyebrow: "Portfólio",
    subtitle:
      "Primeiro QA da Excellent Sistemas, responsável pela implantação da área de qualidade. Faço testes manuais e automatizados junto com a equipe de desenvolvimento.",
    roleLine: "Analista de QA · Playwright, Bruno e K6",
    highlights: [
      "Testes manuais, E2E, de API, regressão e carga.",
      "Cenários escritos a partir da regra de negócio.",
      "Agentes de IA para criar testes mais rápido, sempre com revisão.",
    ],
    primaryCtaLabel: "Ver projetos",
    secondaryCtaLabel: "Contato",
  },
  differentiators: {
    heading: "Meu diferencial",
    items: [
      {
        id: "quality",
        title: "Olhar de QA",
        description:
          "Parto da regra de negócio, tiro dúvidas com o PO e testo também situações além do que foi pedido.",
      },
      {
        id: "databases",
        title: "Banco de dados",
        description:
          "Entrei como DBA e uso esse conhecimento para conferir no banco se os dados foram gravados corretamente.",
      },
      {
        id: "ai-dev",
        title: "Agentes de IA nos testes",
        description:
          "Trabalho com Claude Code. O agente acelera a criação dos testes, e a decisão do que vale continua sendo minha.",
      },
      {
        id: "devops",
        title: "Testes no pipeline",
        description:
          "Nos meus projetos publicados, lint e testes rodam no GitHub Actions antes do deploy.",
      },
    ],
    work: {
      heading: "Como eu trabalho",
      items: [
        {
          title: "Falha bem descrita",
          description:
            "Reproduzo o erro e descrevo o comportamento para o desenvolvedor corrigir.",
        },
        {
          title: "Perto do time",
          description:
            "Contato diário com os desenvolvedores, do entendimento do problema até a entrega.",
        },
      ],
    },
  },
  experience: {
    heading: "Experiência",
    items: [
      {
        id: "excellent",
        company: "Excellent Sistemas",
        role: "QA",
        location: "Curitiba, PR (remoto)",
        locationLabel: "Sede da empresa",
        period: "mar. 2025 — atual",
        timeline: "DBA: mar. 2025 a mai. 2026 · QA: desde mai. 2026",
        highlights: [
          "Implantei a área de QA, começando pelos projetos novos e avançando para os legados.",
          "Automatizo fluxos de ponta a ponta com Playwright, incluindo uma API de consulta a fornecedores de crédito.",
          "Mantenho cenários de API no Bruno para checar, a cada mudança no código, se algo que funcionava quebrou.",
          "Testei a migração de sistemas legados, em PHP (5.6 para 8.3) e Delphi, com testes manuais, automatizados e de casos extremos.",
          "Executo testes de regressão e testes de carga com K6.",
          "Acompanho os logs de produção e verifico a qualidade do código por lint e relatórios de cobertura de testes.",
          "Crio skills para os agentes de IA gerarem roteiros, casos de teste e testes de regressão, e confiro requisições, status codes e regra de negócio antes de usar.",
        ],
      },
    ],
  },
  stack: {
    title: "Stack",
    intro: "Ferramentas e tecnologias com que trabalho.",
    groups: stackGroupsPt,
  },
  projects: [
    {
      id: "inhousebank",
      name: "InHouseBank",
      summary:
        "Controle financeiro pessoal: o salário é dividido em caixinhas e há empréstimos entre caixinhas, com juros que voltam para a própria caixinha. Não é banco nem meio de pagamento.",
      stack: [
        "React",
        "TypeScript",
        "Vite",
        "Vitest",
        "Tailwind CSS",
        "Neon (Postgres)",
        "JWT",
        "Cloudflare Workers",
      ],
      testing:
        "Mais de 160 arquivos de teste com Vitest cobrem as regras de finanças, caixinhas, calendário, login com TOTP e bloqueio, e backup em CSV. No GitHub Actions rodam lint, testes com cobertura mínima e build antes do deploy; os testes com banco de dados só rodam quando ativados à mão.",
      status: "live",
      url: "https://inhousebank.codenes.com.br",
      repoUrl: "https://github.com/codenes-labs/in-house-bank-full",
      published: true,
    },
    {
      id: "recorta34",
      name: "Recorta34",
      summary:
        "Foto 3x4 pronta para imprimir, direto no navegador: a imagem não sai do aparelho.",
      stack: [
        "React",
        "TypeScript",
        "TanStack Start",
        "Vitest",
        "Vite",
        "Tailwind CSS",
        "Cloudflare Workers",
      ],
      testing:
        "8 arquivos de teste com Vitest e Testing Library cobrem ajuste, recorte e qualidade da foto, layout de impressão, PDF, etapas e rota do app. No GitHub Actions rodam lint, testes com cobertura e build antes do deploy.",
      status: "live",
      url: "https://recorta34.codenes.com.br",
      repoUrl: "https://github.com/codenes-labs/recorta34",
      published: true,
    },
    {
      id: "inseminaai",
      name: "InseminaAI",
      summary:
        "Registro e controle de inseminações bovinas, feito para inseminadores autônomos. Em desenvolvimento.",
      stack: ["React", "TypeScript", "Vite", "Vitest", "Tailwind CSS", "PostgreSQL"],
      testing:
        "35 arquivos de teste com Vitest cobrem as regras de inseminações, matrizes, relatórios, importação de CSV, modo offline e login, mais a API de login e de saúde. No GitHub Actions rodam lint e testes com cobertura mínima exigida nas regras de domínio antes do build e do deploy; o teste de isolamento por cadastro no banco não roda no pipeline.",
      status: "in-development",
      url: "https://inseminaai.codenes.com.br",
      repoUrl: "https://github.com/codenes-labs/inseminaai",
      published: true,
    },
    {
      id: "filaflow",
      name: "FilaFlow",
      summary: "Fila pessoal de demandas organizada por prioridade, com projetos e timer Pomodoro. Em desenvolvimento.",
      stack: ["React", "TypeScript", "Vite", "Hono", "PostgreSQL", "Vitest"],
      status: "in-development",
      url: null,
      repoUrl: null,
      published: true,
    },
  ],
  projectsSection: {
    title: "Projetos",
    intro:
      "Projetos meus, com código aberto e testes automatizados que você pode conferir no GitHub.",
    stackLabel: "Tecnologias",
    siteLinkLabel: "Ver online",
    repoLinkLabel: "Código",
    inDevelopmentLabel: "Em desenvolvimento",
    allReposLabel: "Ver todos os repositórios",
    testingLabel: "Como é testado",
  },
  certification: {
    title: "Formação e certificação",
    name: "Formação em Engenharia de Software/FullCycle",
    program: "Geração Tech 4.0",
    issuer: "IEL Ceará (Instituto Euvaldo Lodi)",
    partners:
      "Em parceria com o Governo do Estado do Ceará, por meio da ADECE.",
    workload: "96h/aula",
    period: "Set/2026 a Nov/2026",
    issuedAt: "25 de novembro de 2026",
    certificateUrl:
      "https://certificados.digitalcollege.com.br/certificate/GT-FORM-2026-0216",
    viewCertificateLabel: "Ver certificado",
    modulesHeading: "Conteúdo programático",
    modules: [
      "Engenharia de Software e IA Aplicada",
      "Qualidade de software e testes com IA",
      "DevOps Inteligente e Integração Contínua",
      "System Design e arquitetura escalável com IA",
    ],
    educationHeading: "Formação",
    education: [
      {
        institution: "UNIASSELVI",
        course: "Análise e Desenvolvimento de Sistemas",
        period: "Início em jul/2024 (incompleto)",
      },
    ],
    labels: {
      issuer: "Emissor",
      workload: "Carga horária",
      period: "Período",
      issuedAt: "Emitido em",
    },
  },
  resume: {
    fileName: "curriculo-wesley-nunes.pdf",
    label: "Currículo",
    viewLabel: "Ver currículo",
  },
  contactSection: {
    title: "Contato",
    intro:
      "Está contratando para QA? Fale comigo.",
    emailLabel: "E-mail",
    linkedinLabel: "LinkedIn",
    githubLabel: "GitHub",
  },
  freelancer: {
    buttonLabel: "Freelancer",
    title: "Trabalho freelancer",
    intro: "Conte o que você precisa. Ao enviar, abre uma conversa no WhatsApp com a mensagem pronta.",
    nameLabel: "Nome",
    companyLabel: "Empresa",
    serviceLabel: "Serviço",
    descriptionLabel: "Descreva o que precisa",
    required: "obrigatório",
    optional: "opcional",
    services: [
      { id: "quality", label: "Qualidade e testes" },
      { id: "development", label: "Desenvolvimento" },
      { id: "infrastructure", label: "Infraestrutura" },
      { id: "other", label: "Outros" },
    ],
    submitLabel: "Enviar",
    closeLabel: "Fechar",
    nameError: "Informe seu nome.",
    descriptionError: "Descreva o que você precisa.",
    message: {
      greeting: "Olá, Nunes! Vim pelo seu portfólio.",
      detailsLabel: "Detalhes",
    },
  },
  ui: {
    skipToContent: "Pular para o conteúdo",
    mainNavLabel: "Navegação principal",
    openMenu: "Abrir menu",
    closeMenu: "Fechar menu",
    switchToDark: "Ativar modo escuro",
    switchToLight: "Ativar modo claro",
    languageLabel: "Idioma",
    copyEmail: "Copiar e-mail",
    emailCopied: "Copiado",
    opensInNewTab: "(abre em nova aba)",
    statusLive: "No ar",
    comingSoon: "Em breve",
    openProject: "Abrir projeto",
    portraitAlt: "Wesley Nunes",
    contactCta: "Contato",
  },
  footer: {
    brandBlurb: "Portfólio de Wesley Nunes.",
    madeWith: "Feito com",
    heartLabel: "amor",
    madeWithTail: "e muito café",
    navHeading: "Navegação",
    connectHeading: "Conectar",
    copyright: `© 2026 ${codenesBrand.domain}. Todos os direitos reservados.`,
  },
};
