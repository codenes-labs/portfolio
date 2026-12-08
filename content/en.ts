import { codenesBrand } from "@/content/brand-constants";
import { stackGroupsEn } from "@/content/stack-skills";
import type { PortfolioContent } from "@/content/types";

export const contentEn: PortfolioContent = {
  brand: {
    name: codenesBrand.name,
    domain: codenesBrand.domain,
    portfolioSiteUrl: codenesBrand.portfolioSiteUrl,
  },
  person: {
    fullName: "Wesley Nunes",
    role: "AI Engineer",
    location: "Brazil",
    photoPath: "/nunes.webp",
  },
  contact: {
    email: "wesleynunes.dev@gmail.com",
    linkedinUrl: "https://www.linkedin.com/in/wesleynuneslima/",
    githubUrl: "https://github.com/codenes-labs",
    repositoriesUrl: "https://github.com/orgs/codenes-labs/repositories",
  },
  nav: {
    experience: "Experience",
    stack: "Stack",
    projects: "Projects",
    certification: "Education",
    contact: "Contact",
  },
  hero: {
    eyebrow: "Portfolio",
    subtitle:
      "I come from databases, quality, and DevOps. Today I bring that foundation to AI engineering: agents, skills, and SDD.",
    roleLine:
      "Developer focused on AI Engineering · Agents, Skills and SDD",
    highlights: [
      "AI agents, skills, and SDD in development, with review and tests.",
      "Databases, quality, and DevOps day to day.",
      "Commitment and quick replies.",
    ],
    primaryCtaLabel: "View projects",
    secondaryCtaLabel: "Contact",
  },
  differentiators: {
    heading: "What sets me apart",
    items: [
      {
        id: "ai-dev",
        title: "Agents, skills, and SDD",
        description:
          "I build with AI agents and skills, following SDD, with review, tests, and engineering judgment on what the AI produces.",
      },
      {
        id: "databases",
        title: "Databases",
        description:
          "Daily experience as a DBA: modeling, queries, and the integrity of the data an AI system consumes.",
      },
      {
        id: "quality",
        title: "Quality",
        description:
          "I work on engineering quality and testing. My published projects have automated tests with Vitest.",
      },
      {
        id: "devops",
        title: "DevOps and automation",
        description:
          "Routine automation and continuous delivery. Recorta34, for example, ships to Cloudflare through a CI/CD pipeline.",
      },
    ],
    work: {
      heading: "How I work",
      items: [
        "Commitment, clear goals, and a view of what the company needs.",
        "I like feedback and being recognized for what I deliver.",
      ],
    },
  },
  experience: {
    heading: "Experience",
    items: [
      {
        id: "excellent",
        company: "Excellent Sistemas",
        role: "DBA, focused on AI, quality, and DevOps",
        location: "Curitiba, PR, Brazil",
        period: "Mar 2025 — present",
        highlights: [
          "One of the first to adopt the SDD (Spec-Driven Development) structure and to work with AI agents at the company.",
          "I create skills and prompts so agents spend fewer tokens, deliver without making things up, and cause less rework, speeding up delivery.",
          "Responsible for migrating a legacy PHP monolith from PHP 5.6 to 8.3.36, with tests during the migration.",
          "Set up the monolith to run in containers on GKE, on Google Cloud (GCP).",
        ],
      },
    ],
  },
  stack: {
    title: "Stack",
    intro:
      "What I use day to day.",
    groups: stackGroupsEn,
  },
  projects: [
    {
      id: "inseminaai",
      name: "InseminaAI",
      summary:
        "Record keeping and control of cattle inseminations, built for independent inseminators. In development.",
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
        "Personal finance control: salary is split into savings boxes, with loans between boxes and interest that goes back to the box. It is not a bank or a payment method.",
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
        "3x4 photo ready to print, right in the browser: the image never leaves the device.",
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
      summary: "Personal queue of tasks ordered by priority, with projects and a Pomodoro timer. In development.",
      stack: ["React", "TypeScript", "Vite", "Hono", "PostgreSQL", "Vitest"],
      status: "in-development",
      url: null,
      repoUrl: null,
      published: true,
    },
  ],
  projectsSection: {
    title: "Projects",
    intro:
      "Projects with open source code in the Codenes organization on GitHub.",
    stackLabel: "Technologies",
    siteLinkLabel: "View live",
    repoLinkLabel: "Code",
    inDevelopmentLabel: "In development",
    allReposLabel: "See all repositories",
  },
  certification: {
    title: "Education and certification",
    name: "Software Engineering/FullCycle Program",
    program: "Geração Tech 4.0",
    issuer: "IEL Ceará (Euvaldo Lodi Institute)",
    partners:
      "In partnership with the Government of the State of Ceará, through ADECE.",
    workload: "96 class hours",
    period: "Sep 2026 to Nov 2026",
    issuedAt: "November 25, 2026",
    certificateUrl:
      "https://certificados.digitalcollege.com.br/certificate/GT-FORM-2026-0216",
    viewCertificateLabel: "View certificate",
    modulesHeading: "Curriculum",
    modules: [
      "Software Engineering and Applied AI",
      "Software quality and testing with AI",
      "Smart DevOps and Continuous Integration",
      "System Design and scalable architecture with AI",
    ],
    educationHeading: "Education",
    education: [
      {
        institution: "UNIASSELVI",
        course: "Systems Analysis and Development",
        period: "Jul 2024 – Dec 2026",
      },
    ],
    labels: {
      issuer: "Issuer",
      workload: "Workload",
      period: "Period",
      issuedAt: "Issued on",
    },
  },
  resume: {
    fileName: "curriculo-wesley-nunes-en.pdf",
    label: "Resume",
    viewLabel: "View resume",
  },
  contactSection: {
    title: "Contact",
    intro:
      "Hiring for AI engineering or development? Get in touch.",
    emailLabel: "Email",
    linkedinLabel: "LinkedIn",
    githubLabel: "GitHub",
  },
  freelancer: {
    buttonLabel: "Freelancer",
    title: "Freelance work",
    intro: "Tell me what you need. On send, a WhatsApp chat opens with the message ready.",
    nameLabel: "Name",
    companyLabel: "Company",
    serviceLabel: "Service",
    descriptionLabel: "Describe what you need",
    required: "required",
    optional: "optional",
    services: [
      { id: "development", label: "Development", messageLabel: "development" },
      { id: "quality", label: "Quality and testing", messageLabel: "quality and testing" },
      { id: "infrastructure", label: "Infrastructure", messageLabel: "infrastructure" },
      { id: "other", label: "Other", messageLabel: "other services" },
    ],
    submitLabel: "Send",
    closeLabel: "Close",
    nameError: "Enter your name.",
    descriptionError: "Describe what you need for the Other service.",
    sendNote: "Nothing is stored on this site. The message opens in WhatsApp, in a new tab.",
    message: {
      greeting: "Hi, Nunes!",
      intro: "I'm",
      companyJoin: ", from",
      interest: "I'm interested in",
    },
  },
  ui: {
    skipToContent: "Skip to content",
    mainNavLabel: "Main navigation",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    switchToDark: "Switch to dark mode",
    switchToLight: "Switch to light mode",
    languageLabel: "Language",
    copyEmail: "Copy email",
    emailCopied: "Copied",
    opensInNewTab: "(opens in a new tab)",
    statusLive: "Live",
    comingSoon: "Coming soon",
    openProject: "Open project",
    portraitAlt: "Wesley Nunes",
    contactCta: "Contact",
  },
  footer: {
    brandBlurb: "Portfolio of Wesley Nunes.",
    madeWith: "Made with",
    heartLabel: "love",
    madeWithTail: "and plenty of coffee",
    navHeading: "Navigation",
    connectHeading: "Connect",
    copyright: `© 2026 ${codenesBrand.domain}. All rights reserved.`,
  },
};
