export type PersonInfo = {
  fullName: string;
  /** Target role shown in the hero, e.g. "Analista de QA". */
  role: string;
  location: string;
  /** Path under `public/`, or null to show no portrait. Only set after the owner approves a photo. */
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
  projects: string;
  contact: string;
};

export type HeroContent = {
  /** One sentence under the role. */
  lead: string;
  primaryCtaLabel: string;
};

/** One bar of the DBA → QA line. `weight` is the relative width (months). */
export type TimelineStep = {
  role: string;
  period: string;
  weight: number;
};

export type ToolRow = { label: string; value: string };

export type DetailItem = { title: string; text: string };

export type EducationItem = {
  title: string;
  /** Institution and period. No status words (completed, studying, paused). */
  detail: string;
  link?: { label: string; url: string };
};

export type ExperienceContent = {
  heading: string;
  company: string;
  /** Where the company is based (not where the owner lives). */
  location: string;
  detailsLabel: string;
  timeline: TimelineStep[];
  doHeading: string;
  doItems: string[];
  toolsHeading: string;
  tools: ToolRow[];
  educationHeading: string;
  education: EducationItem[];
  details: {
    heading: string;
    backLabel: string;
    items: DetailItem[];
    techHeading: string;
  };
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
  groups: SkillGroup[];
};

export type ProjectStatus = "live" | "in-development";

export type ProjectItem = {
  id: string;
  name: string;
  /** Path under `public/`. */
  image: string;
  summary: string;
  /** Short line such as "8 arquivos de teste". */
  testFiles: string;
  /** Technologies confirmed in the project repository. */
  stack: string[];
  status: ProjectStatus;
  /** Live site; null while it is not ready to open. */
  url: string | null;
  repoUrl: string | null;
  published: boolean;
};

export type ProjectsSectionContent = {
  title: string;
  /** `{name}` is replaced by the project name. */
  imageAlt: string;
  openLabel: string;
  openAria: string;
  codeLabel: string;
  codeAria: string;
  inDevelopmentLabel: string;
  pauseLabel: string;
  continueLabel: string;
  previousLabel: string;
  nextLabel: string;
  /** "{n} de {total}" */
  counter: string;
};

export type ContactSectionContent = {
  title: string;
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
  homeLabel: string;
  backHomeLabel: string;
  copyEmail: string;
  emailCopied: string;
  opensInNewTab: string;
  portraitAlt: string;
};

/** The button only renders when `fileName` exists in `public/` at build time. */
export type ResumeContent = {
  fileName: string;
  label: string;
  viewLabel: string;
};

export type SiteBrand = {
  /** Wordmark of the portfolio ("Nunes."). */
  name: string;
  domain: string;
  portfolioSiteUrl: string;
};

export type FooterContent = {
  /** Text before the heart, e.g. "Feito com". */
  madeWith: string;
  /** Screen reader text for the heart symbol. */
  heartLabel: string;
  /** Text between the heart and the link, e.g. "por". */
  madeBy: string;
  /** Who made the site (link text). */
  makerName: string;
  makerUrl: string;
  copyright: string;
};

export type PortfolioContent = {
  brand: SiteBrand;
  person: PersonInfo;
  contact: ContactInfo;
  nav: NavContent;
  hero: HeroContent;
  experience: ExperienceContent;
  stack: StackContent;
  projects: ProjectItem[];
  projectsSection: ProjectsSectionContent;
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
