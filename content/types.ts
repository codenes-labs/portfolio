export type PersonInfo = {
  fullName: string;
  /** Target role shown in the hero, e.g. "Analista de QA". */
  role: string;
  location: string;
  /** Path under `public/`, or null to show monogram. Only set after the owner approves a photo. */
  photoPath: string | null;
};

export type ContactInfo = {
  email: string | null;
  linkedinUrl: string;
  /** GitHub organization profile. */
  githubUrl: string;
  /** Public list of repositories. */
  repositoriesUrl: string;
};

export type NavContent = {
  experience: string;
  stack: string;
  projects: string;
  certification: string;
  contact: string;
};

export type HeroContent = {
  eyebrow: string;
  subtitle: string;
  /** Role line under the subtitle, e.g. "Analista de QA · Playwright, Bruno e K6". */
  roleLine: string;
  /** Three short lines about skills and posture, shown under the subtitle. */
  highlights: string[];
  primaryCtaLabel: string;
  secondaryCtaLabel: string;
};

export type Differentiator = {
  id: string;
  title: string;
  description: string;
};

export type WorkStyleContent = {
  heading: string;
  items: { title: string; description: string }[];
};

export type DifferentiatorsContent = {
  heading: string;
  items: Differentiator[];
  work: WorkStyleContent;
};

export type ExperienceItem = {
  id: string;
  company: string;
  role: string;
  /** Where the company is based (not where the owner lives). */
  location: string;
  /** Label shown before `location`, e.g. "Sede da empresa". */
  locationLabel: string;
  period: string;
  /** Short role history, e.g. "DBA: mar. 2025 a mai. 2026 · QA: desde mai. 2026". */
  timeline?: string;
  highlights: string[];
};

/** Course, school and period. No status words (completed, studying, paused). */
export type EducationItem = {
  institution: string;
  course: string;
  period: string;
};

export type ExperienceContent = {
  heading: string;
  items: ExperienceItem[];
};

/** `null` iconSlug means no icon. No proficiency level is ever declared. */
export type StackSkill = {
  label: string;
  iconSlug: string | null;
};

export type SkillGroup = {
  id: string;
  label: string;
  /** Primary groups get more visual weight (target role: QA Analyst). */
  emphasis: "primary" | "secondary";
  items: StackSkill[];
};

export type StackContent = {
  title: string;
  intro: string;
  groups: SkillGroup[];
};

export type ProjectStatus = "live" | "in-development";

export type ProjectItem = {
  id: string;
  name: string;
  summary: string;
  /** Technologies confirmed in the project repository. */
  stack: string[];
  /** How the project is tested, checked in its public repository. Left out when there is no public repository. */
  testing?: string;
  status: ProjectStatus;
  /** Live site; null while in development. */
  url: string | null;
  repoUrl: string | null;
  published: boolean;
};

export type ProjectsSectionContent = {
  title: string;
  intro: string;
  stackLabel: string;
  siteLinkLabel: string;
  repoLinkLabel: string;
  inDevelopmentLabel: string;
  allReposLabel: string;
  /** Label for the `testing` line, e.g. "Como é testado". */
  testingLabel: string;
};

export type CertificationContent = {
  title: string;
  /** Exact name as printed on the certificate. */
  name: string;
  program: string;
  issuer: string;
  partners: string;
  workload: string;
  period: string;
  issuedAt: string;
  /** Public verification page of the certificate (the PDF itself is not published). */
  certificateUrl: string;
  viewCertificateLabel: string;
  modulesHeading: string;
  modules: string[];
  educationHeading: string;
  education: EducationItem[];
  labels: {
    issuer: string;
    workload: string;
    period: string;
    issuedAt: string;
  };
};

export type ContactSectionContent = {
  title: string;
  intro: string;
  emailLabel: string;
  linkedinLabel: string;
  githubLabel: string;
};

/** Interface strings: accessibility labels and small UI texts. */
export type UiLabels = {
  skipToContent: string;
  mainNavLabel: string;
  openMenu: string;
  closeMenu: string;
  switchToDark: string;
  switchToLight: string;
  languageLabel: string;
  copyEmail: string;
  emailCopied: string;
  opensInNewTab: string;
  statusLive: string;
  comingSoon: string;
  openProject: string;
  portraitAlt: string;
  contactCta: string;
};

/** The button only renders when `fileName` exists in `public/` at build time. */
export type ResumeContent = {
  fileName: string;
  label: string;
  viewLabel: string;
};

export type SiteBrand = {
  name: string;
  domain: string;
  portfolioSiteUrl: string;
};

export type FooterContent = {
  brandBlurb: string;
  /** Text before the heart, e.g. "Feito com". */
  madeWith: string;
  /** Screen reader text for the heart symbol, e.g. "amor". */
  heartLabel: string;
  /** Text after the heart, e.g. "e muito café". */
  madeWithTail: string;
  navHeading: string;
  connectHeading: string;
  copyright: string;
};

export type PortfolioContent = {
  brand: SiteBrand;
  person: PersonInfo;
  contact: ContactInfo;
  nav: NavContent;
  hero: HeroContent;
  differentiators: DifferentiatorsContent;
  experience: ExperienceContent;
  stack: StackContent;
  projects: ProjectItem[];
  projectsSection: ProjectsSectionContent;
  certification: CertificationContent;
  resume: ResumeContent;
  contactSection: ContactSectionContent;
  freelancer: FreelancerContent;
  ui: UiLabels;
  footer: FooterContent;
};

export type FreelancerServiceId =
  | "development"
  | "quality"
  | "infrastructure"
  | "other";

export type FreelancerContent = {
  buttonLabel: string;
  title: string;
  intro: string;
  nameLabel: string;
  companyLabel: string;
  serviceLabel: string;
  descriptionLabel: string;
  required: string;
  optional: string;
  services: { id: FreelancerServiceId; label: string }[];
  submitLabel: string;
  closeLabel: string;
  nameError: string;
  descriptionError: string;
  /** Pieces of the message that is sent. */
  message: {
    greeting: string;
    detailsLabel: string;
  };
};
