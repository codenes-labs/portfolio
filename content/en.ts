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
    role: "QA Analyst",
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
      "First QA at Excellent Sistemas, responsible for setting up the quality area. I do manual and automated testing alongside the development team.",
    roleLine: "QA Analyst · Playwright, Bruno and K6",
    highlights: [
      "Manual, E2E, API, regression and load testing.",
      "Test scenarios written from the business rules.",
      "AI agents to create tests faster, always reviewed.",
    ],
    primaryCtaLabel: "View projects",
    secondaryCtaLabel: "Contact",
  },
  differentiators: {
    heading: "What sets me apart",
    items: [
      {
        id: "quality",
        title: "QA mindset",
        description:
          "I start from the business rules, clear up doubts with the PO and also test situations beyond what was asked.",
      },
      {
        id: "databases",
        title: "Databases",
        description:
          "I started as a DBA and use that knowledge to check in the database that data was saved correctly.",
      },
      {
        id: "ai-dev",
        title: "AI agents in testing",
        description:
          "I work with Claude Code. The agent speeds up test creation, and deciding what holds up is still my call.",
      },
      {
        id: "devops",
        title: "Tests in the pipeline",
        description:
          "In my published projects, linting and tests run on GitHub Actions before deployment.",
      },
    ],
    work: {
      heading: "How I work",
      items: [
        {
          title: "Clear bug reports",
          description:
            "I reproduce the error and describe the behavior so the developer can fix it.",
        },
        {
          title: "Close to the team",
          description:
            "Daily contact with developers, from understanding the problem to delivery.",
        },
      ],
    },
  },
  experience: {
    heading: "Experience",
    items: [
      {
        id: "excellent",
        company: "Excellent Sistemas",
        role: "QA",
        location: "Curitiba, PR, Brazil (remote)",
        locationLabel: "Company headquarters",
        period: "Mar 2025 — present",
        timeline: "DBA: Mar 2025 to May 2026 · QA: since May 2026",
        highlights: [
          "Set up the QA area, starting with new projects and moving on to legacy ones.",
          "Automate end-to-end flows with Playwright, including an API that queries credit data providers.",
          "Maintain API scenarios in Bruno to check, on every code change, whether something that worked has broken.",
          "Tested the migration of legacy systems, in PHP (5.6 to 8.3) and Delphi, with manual, automated and edge-case tests.",
          "Run regression tests and load tests with K6.",
          "Monitor production logs and check code quality through linting and test coverage reports.",
          "Create skills for AI agents to generate test scripts, test cases and regression tests, and check requests, status codes and business rules before using them.",
        ],
      },
    ],
  },
  stack: {
    title: "Stack",
    intro: "Tools and technologies I work with.",
    groups: stackGroupsEn,
  },
  projects: [
    {
      id: "inhousebank",
      name: "InHouseBank",
      summary:
        "Personal finance control: salary is split into savings boxes, with loans between boxes and interest that goes back to the box. It is not a bank or a payment method.",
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
        "Over 160 Vitest test files cover the rules for finances, savings boxes, calendar, login with TOTP and lockout, and CSV backup. On GitHub Actions, lint, tests with minimum coverage and the build run before deploy; the tests that use a database only run when switched on by hand.",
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
        "Vitest",
        "Vite",
        "Tailwind CSS",
        "Cloudflare Workers",
      ],
      testing:
        "8 Vitest and Testing Library test files cover photo adjustment, cropping and quality, print layout, PDF, steps and the app route. On GitHub Actions, lint, tests with coverage and the build run before deploy.",
      status: "live",
      url: "https://recorta34.codenes.com.br",
      repoUrl: "https://github.com/codenes-labs/recorta34",
      published: true,
    },
    {
      id: "inseminaai",
      name: "InseminaAI",
      summary:
        "Record keeping and control of cattle inseminations, built for independent inseminators. In development.",
      stack: ["React", "TypeScript", "Vite", "Vitest", "Tailwind CSS", "PostgreSQL"],
      testing:
        "35 Vitest test files cover the rules for inseminations, breeding cows, reports, CSV import, offline mode and login, plus the login and health API. On GitHub Actions, lint and tests with the required minimum coverage on the domain rules run before the build and deploy; the per-account database isolation test does not run in the pipeline.",
      status: "in-development",
      url: "https://inseminaai.codenes.com.br",
      repoUrl: "https://github.com/codenes-labs/inseminaai",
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
      "My own projects, open source, with automated tests you can check on GitHub.",
    stackLabel: "Technologies",
    siteLinkLabel: "View live",
    repoLinkLabel: "Code",
    inDevelopmentLabel: "In development",
    allReposLabel: "See all repositories",
    testingLabel: "How it is tested",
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
        period: "Started Jul 2024 (not completed)",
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
      "Hiring for QA? Get in touch.",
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
      { id: "quality", label: "Quality and testing" },
      { id: "development", label: "Development" },
      { id: "infrastructure", label: "Infrastructure" },
      { id: "other", label: "Other" },
    ],
    submitLabel: "Send",
    closeLabel: "Close",
    nameError: "Enter your name.",
    descriptionError: "Describe what you need.",
    message: {
      greeting: "Hello, Nunes! I found you through your portfolio.",
      detailsLabel: "Details",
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
