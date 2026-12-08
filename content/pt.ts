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
    role: "Engenheiro de IA",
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
      "Vim de banco de dados, qualidade e DevOps. Hoje levo essa base para a engenharia de IA: agentes, skills e SDD.",
    roleLine:
      "Desenvolvedor com foco em Engenharia de IA · Agentes, Skills e SDD",
    highlights: [
      "Agentes de IA, skills e SDD no desenvolvimento, com revisão e testes.",
      "Banco de dados, qualidade e DevOps no dia a dia.",
      "Comprometimento e resposta rápida.",
    ],
    primaryCtaLabel: "Ver projetos",
    secondaryCtaLabel: "Contato",
  },
  differentiators: {
    heading: "Meu diferencial",
    items: [
      {
        id: "ai-dev",
        title: "Agentes, skills e SDD",
        description:
          "Desenvolvo com agentes de IA e skills, seguindo SDD, com revisão, testes e critério de engenharia sobre o que a IA gera.",
      },
      {
        id: "databases",
        title: "Banco de dados",
        description:
          "Experiência diária como DBA: modelagem, consultas e a integridade dos dados que um sistema com IA consome.",
      },
      {
        id: "quality",
        title: "Qualidade",
        description:
          "Atuo com qualidade de engenharia e testes. Meus projetos publicados têm testes automatizados com Vitest.",
      },
      {
        id: "devops",
        title: "DevOps e automação",
        description:
          "Automação de rotinas e entrega contínua. O Recorta34, por exemplo, publica no Cloudflare por pipeline de CI/CD.",
      },
    ],
    work: {
      heading: "Como eu trabalho",
      items: [
        "Comprometimento, metas claras e visão do que a empresa precisa.",
        "Gosto de feedback e de ser reconhecido pelo que entrego.",
      ],
    },
  },
  experience: {
    heading: "Experiência",
    items: [
      {
        id: "excellent",
        company: "Excellent Sistemas",
        role: "DBA, com foco em IA, qualidade e DevOps",
        location: "Curitiba, PR",
        period: "mar. 2025 — atual",
        highlights: [
          "Um dos primeiros a implementar a estrutura SDD (Spec-Driven Development) e a trabalhar com agentes de IA na empresa.",
          "Crio skills e prompts para os agentes gastarem menos tokens, entregarem sem inventar e com menos retrabalho, ganhando velocidade na entrega.",
          "Responsável pela migração de um monólito PHP legado, do PHP 5.6 para o 8.3.36, com testes durante a migração.",
          "Organização do monólito para rodar em contêineres no GKE, no Google Cloud (GCP).",
        ],
      },
    ],
  },
  stack: {
    title: "Stack",
    intro:
      "O que uso no dia a dia.",
    groups: stackGroupsPt,
  },
  projects: [
    {
      id: "inseminaai",
      name: "InseminaAI",
      summary:
        "Registro e controle de inseminações bovinas, feito para inseminadores autônomos. Em desenvolvimento.",
      stack: ["React", "TypeScript", "Vite", "Tailwind CSS", "PostgreSQL", "Vitest"],
      status: "in-development",
      url: "https://inseminaai.codenes.com.br",
      repoUrl: "https://github.com/codenes-labs/inseminaai",
      published: true,
    },
    {
      id: "inhousebank",
      name: "InHouseBank",
      summary:
        "Controle financeiro pessoal: o salário é dividido em caixinhas e há empréstimos entre caixinhas, com juros que voltam para a própria caixinha. Não é banco nem meio de pagamento.",
      stack: [
        "React",
        "TypeScript",
        "Vite",
        "Tailwind CSS",
        "Neon (Postgres)",
        "JWT",
        "Cloudflare Workers",
        "Vitest",
      ],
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
        "Vite",
        "Tailwind CSS",
        "Cloudflare Workers",
        "Vitest",
      ],
      status: "live",
      url: "https://recorta34.codenes.com.br",
      repoUrl: "https://github.com/codenes-labs/recorta34",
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
      "Projetos com código aberto na organização Codenes no GitHub.",
    stackLabel: "Tecnologias",
    siteLinkLabel: "Ver online",
    repoLinkLabel: "Código",
    inDevelopmentLabel: "Em desenvolvimento",
    allReposLabel: "Ver todos os repositórios",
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
        period: "Jul/2024 – Dez/2026",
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
      "Está contratando para engenharia de IA ou desenvolvimento? Fale comigo.",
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
      { id: "development", label: "Desenvolvimento", messageLabel: "desenvolvimento" },
      { id: "quality", label: "Qualidade e testes", messageLabel: "qualidade e testes" },
      { id: "infrastructure", label: "Infraestrutura", messageLabel: "infraestrutura" },
      { id: "other", label: "Outros", messageLabel: "outros serviços" },
    ],
    submitLabel: "Enviar",
    closeLabel: "Fechar",
    nameError: "Informe seu nome.",
    descriptionError: "Descreva o que você precisa para o serviço Outros.",
    sendNote: "Nada é guardado neste site. A mensagem abre no WhatsApp, em uma nova aba.",
    message: {
      greeting: "Olá, Nunes!",
      intro: "Sou",
      companyJoin: ", da empresa",
      interest: "Tenho interesse em",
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
