import { codenesBrand } from "@/content/brand-constants";
import {
  buildingSkillsEn,
  inUseSkills,
  practiceAreasEn,
} from "@/content/stack-skills";
import type { PortfolioContent } from "@/content/types";

export const contentEn: PortfolioContent = {
  brand: {
    name: codenesBrand.name,
    domain: codenesBrand.domain,
    portfolioSiteUrl: codenesBrand.portfolioSiteUrl,
  },
  person: {
    fullName: "Nunes",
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
    about: "About",
    stack: "Stack",
    projects: "Projects",
    certification: "Certification",
    contact: "Contact",
  },
  hero: {
    eyebrow: "AI Engineer",
    subtitle:
      "I come from databases, quality, security, and DevOps. Today I bring that foundation to AI-assisted software development.",
    primaryCtaLabel: "View projects",
    secondaryCtaLabel: "Contact",
  },
  about: {
    title: "About",
    lead:
      "I am a DBA working on engineering quality and automation at Excellent Sistemas. I am looking to move into a software development and AI engineering role.",
    paragraphs: [
      "At work I deal with databases, testing, security, and DevOps, and I also write code. That gives me an end-to-end view: from the data that comes in to the system running in production.",
      "Outside work, I build and publish my own applications under the Codenes organization, with open source code on GitHub. In 2026 I completed the Software Engineering/FullCycle program, which includes applied AI.",
    ],
    differentiatorsHeading: "What sets me apart",
    differentiators: [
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
        id: "security",
        title: "Security",
        description:
          "Security is part of my current job and I carry it into code: data privacy and careful handling of secrets.",
      },
      {
        id: "devops",
        title: "DevOps and automation",
        description:
          "Routine automation and continuous delivery. Recorta34, for example, ships to Cloudflare through a CI/CD pipeline.",
      },
      {
        id: "ai-dev",
        title: "AI-assisted development",
        description:
          "Software development with AI support, with review, tests, and engineering judgment on what the AI produces.",
      },
    ],
  },
  experience: {
    heading: "Experience",
    items: [
      {
        id: "excellent",
        company: "Excellent Sistemas",
        role: "DBA | Engineering Quality and Automation",
        location: "Curitiba, PR, Brazil",
        period: "Mar 2025 — present",
      },
      {
        id: "si-analista",
        company: "SI Informática",
        role: "Support analyst",
        location: "Limoeiro do Norte, CE, Brazil",
        period: "2016",
      },
    ],
    educationHeading: "Education",
    education: [
      {
        institution: "UNIASSELVI",
        course: "Systems Analysis and Development",
        period: "2024 — 2026",
      },
    ],
  },
  stack: {
    title: "Stack",
    intro:
      "No skill bars: this is what I use today and what I am adding.",
    groups: [
      {
        id: "in-use",
        label: "In use",
        note: "Languages I work with today.",
        items: inUseSkills,
      },
      {
        id: "building",
        label: "Adding",
        note: "Entering my work because of AI.",
        items: buildingSkillsEn,
      },
      {
        id: "practice",
        label: "Areas of work",
        note: "Where I work day to day.",
        items: practiceAreasEn,
      },
    ],
  },
  projects: [
    {
      id: "inseminaai",
      name: "InseminaAI",
      summary:
        "App to record inseminations, diagnoses, and repeat breedings of cattle, built for field use on a phone.",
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
        "Personal finance control: organizes salary, savings boxes with yield, installments, and payment booklets. It does not move money and is not a payment method. It has public documentation and an OpenAPI-described API.",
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
        "Crops a photo to 3x4 and generates a true-size A4 PDF for printing. Everything runs in the browser: the image never leaves the device.",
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
      summary: "In development. The description will be added once a version is published.",
      stack: [],
      status: "in-development",
      url: null,
      repoUrl: null,
      published: true,
    },
  ],
  projectsSection: {
    title: "Projects",
    intro:
      "Live applications, with open source code in the Codenes organization on GitHub.",
    stackLabel: "Technologies",
    siteLinkLabel: "View live",
    repoLinkLabel: "Code",
    inDevelopmentLabel: "In development",
    allReposLabel: "See all repositories",
  },
  certification: {
    title: "Certification",
    name: "Software Engineering/FullCycle Program",
    program: "Geração Tech 4.0",
    issuer: "IEL Ceará (Euvaldo Lodi Institute)",
    partners:
      "In partnership with the Government of the State of Ceará, through ADECE.",
    workload: "96 class hours",
    period: "Sep 2026 to Nov 2026",
    issuedAt: "November 25, 2026",
    modulesHeading: "Curriculum",
    modules: [
      "Software Engineering and Applied AI",
      "Software quality and testing with AI",
      "Smart DevOps and Continuous Integration",
      "System Design and scalable architecture with AI",
    ],
    labels: {
      issuer: "Issuer",
      workload: "Workload",
      period: "Period",
      issuedAt: "Issued on",
    },
  },
  contactSection: {
    title: "Contact",
    intro:
      "Hiring for AI engineering or development? Get in touch.",
    emailLabel: "Email",
    linkedinLabel: "LinkedIn",
    githubLabel: "GitHub",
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
    portraitAlt: "Nunes",
    contactCta: "Contact",
  },
  footer: {
    brandBlurb: "Portfolio of Nunes. Made in Brazil.",
    navHeading: "Navigation",
    connectHeading: "Connect",
    copyright: `© 2026 ${codenesBrand.domain}. All rights reserved.`,
  },
};
