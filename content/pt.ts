import { codenesBrand } from "@/content/brand-constants";
import {
  buildingSkillsPt,
  inUseSkills,
  practiceAreasPt,
} from "@/content/stack-skills";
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
    eyebrow: "Engenheiro de IA",
    subtitle:
      "Vim de banco de dados, qualidade, segurança e DevOps. Hoje levo essa base para o desenvolvimento de software com IA.",
    highlights: [
      "Banco de dados, qualidade, segurança e DevOps no dia a dia.",
      "Desenvolvimento com IA e agentes, com revisão e testes.",
      "Comprometimento e resposta rápida.",
    ],
    primaryCtaLabel: "Ver projetos",
    secondaryCtaLabel: "Contato",
  },
  differentiators: {
    heading: "Meu diferencial",
    items: [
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
        id: "security",
        title: "Segurança",
        description:
          "Segurança faz parte do meu trabalho atual e eu levo isso para o código: privacidade dos dados e cuidado com segredos.",
      },
      {
        id: "devops",
        title: "DevOps e automação",
        description:
          "Automação de rotinas e entrega contínua. O Recorta34, por exemplo, publica no Cloudflare por pipeline de CI/CD.",
      },
      {
        id: "ai-dev",
        title: "Desenvolvimento com IA",
        description:
          "Desenvolvimento de software com apoio de IA, com revisão, testes e critério de engenharia sobre o que a IA gera.",
      },
    ],
    work: {
      heading: "Como eu trabalho",
      items: [
        "Comprometimento e dedicação.",
        "Atuo de forma proativa, com comunicação clara e retorno ágil.",
        "Gosto de cobrar e acompanhar para resolver com agilidade.",
      ],
    },
  },
  experience: {
    heading: "Experiência",
    items: [
      {
        id: "excellent",
        company: "Excellent Sistemas",
        role: "DBA | Qualidade de Engenharia e Automação",
        location: "Curitiba, PR",
        period: "mar. 2025 — atual",
        highlights: [
          "Um dos primeiros a implementar a estrutura SDD (Spec-Driven Development) e a trabalhar com agentes de IA na empresa.",
          "Responsável pela migração de um monólito PHP legado, do PHP 5.6 para o 8.3.36 (em andamento).",
          "Testes durante a migração.",
          "Organização do monólito para rodar em contêineres no GKE, no Google Cloud (GCP).",
        ],
      },
    ],
  },
  stack: {
    title: "Stack",
    intro:
      "Sem barras de nível: aqui está o que uso hoje e o que estou incorporando.",
    groups: [
      {
        id: "in-use",
        label: "Em uso",
        note: "Linguagens com as quais trabalho hoje.",
        items: inUseSkills,
      },
      {
        id: "building",
        label: "Incorporando",
        note: "Entram no meu trabalho por causa da IA.",
        items: buildingSkillsPt,
      },
      {
        id: "practice",
        label: "Áreas de atuação",
        note: "Onde trabalho no dia a dia.",
        items: practiceAreasPt,
      },
    ],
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
    downloadLabel: "Baixar currículo",
  },
  contactSection: {
    title: "Contato",
    intro:
      "Está contratando para engenharia de IA ou desenvolvimento? Fale comigo.",
    emailLabel: "E-mail",
    linkedinLabel: "LinkedIn",
    githubLabel: "GitHub",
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
    brandBlurb: "Portfólio de Wesley Nunes. Feito no Brasil.",
    navHeading: "Navegação",
    connectHeading: "Conectar",
    copyright: `© 2026 ${codenesBrand.domain}. Todos os direitos reservados.`,
  },
};
