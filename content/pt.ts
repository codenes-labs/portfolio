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
    fullName: "Nunes",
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
    about: "Sobre",
    stack: "Stack",
    projects: "Projetos",
    certification: "Certificação",
    contact: "Contato",
  },
  hero: {
    eyebrow: "Engenheiro de IA",
    subtitle:
      "Vim de banco de dados, qualidade, segurança e DevOps. Hoje levo essa base para o desenvolvimento de software com IA.",
    primaryCtaLabel: "Ver projetos",
    secondaryCtaLabel: "Contato",
  },
  about: {
    title: "Sobre",
    lead:
      "Sou DBA e atuo com qualidade de engenharia e automação na Excellent Sistemas. Quero migrar para uma vaga de desenvolvimento e engenharia de IA.",
    paragraphs: [
      "No trabalho convivo com banco de dados, testes, segurança e DevOps, e também desenvolvo. Isso me dá uma visão de ponta a ponta: do dado que entra ao sistema que roda em produção.",
      "Fora do trabalho, construo e publico aplicações próprias na organização Codenes, com código aberto no GitHub. Concluí em 2026 a formação em Engenharia de Software/FullCycle, que inclui IA aplicada.",
    ],
    differentiatorsHeading: "Meu diferencial",
    differentiators: [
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
      },
      {
        id: "si-analista",
        company: "SI Informática",
        role: "Analista de suporte",
        location: "Limoeiro do Norte, CE",
        period: "2016",
      },
    ],
    educationHeading: "Formação",
    education: [
      {
        institution: "UNIASSELVI",
        course: "Análise e Desenvolvimento de Sistemas",
        period: "2024 — 2026",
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
        "App para registrar inseminações, diagnósticos e repetições de matrizes bovinas, feito para uso no campo, pelo celular.",
      stack: ["React", "TypeScript", "Vite", "Tailwind CSS", "PostgreSQL", "Vitest"],
      status: "live",
      url: "https://inseminaai.codenes.com.br",
      repoUrl: "https://github.com/codenes-labs/inseminaai",
      published: true,
    },
    {
      id: "inhousebank",
      name: "InHouseBank",
      summary:
        "Controle financeiro pessoal: organiza o salário, caixinhas com rendimento, parcelamentos e carnês. Não movimenta dinheiro nem é meio de pagamento. Tem documentação pública e API descrita em OpenAPI.",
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
        "Recorta a foto em 3x4 e gera um PDF A4 em tamanho real para imprimir. Tudo acontece no navegador: a imagem não sai do aparelho.",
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
      summary: "Em desenvolvimento. A descrição entra quando houver versão publicada.",
      stack: [],
      status: "in-development",
      url: null,
      repoUrl: null,
      published: true,
    },
  ],
  projectsSection: {
    title: "Projetos",
    intro:
      "Aplicações no ar, com código aberto na organização Codenes no GitHub.",
    stackLabel: "Tecnologias",
    siteLinkLabel: "Ver online",
    repoLinkLabel: "Código",
    inDevelopmentLabel: "Em desenvolvimento",
    allReposLabel: "Ver todos os repositórios",
  },
  certification: {
    title: "Certificação",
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
    labels: {
      issuer: "Emissor",
      workload: "Carga horária",
      period: "Período",
      issuedAt: "Emitido em",
    },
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
    portraitAlt: "Nunes",
    contactCta: "Contato",
  },
  footer: {
    brandBlurb: "Portfólio de Nunes. Feito no Brasil.",
    navHeading: "Navegação",
    connectHeading: "Conectar",
    copyright: `© 2026 ${codenesBrand.domain}. Todos os direitos reservados.`,
  },
};
