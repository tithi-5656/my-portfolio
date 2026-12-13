/**
 * Portfolio content model.
 *
 * Every visible piece of professional information is described here and
 * filled in from `src/data/portfolio.ts`. Sections render only when their
 * data is present, so an empty array (or `null`) hides the section.
 */

export type IconName =
  | "code"
  | "layers"
  | "server"
  | "database"
  | "radio"
  | "workflow"
  | "sparkles"
  | "gauge"
  | "users"
  | "git"
  | "network"
  | "laptop"
  | "video"
  | "dashboard"
  | "package"
  | "utensils"
  | "globe"
  | "shield"
  | "brain"
  | "monitor"
  | "target";

export interface Profile {
  name: string;
  /** Short role line shown under the name. */
  headline: string;
  /** Role titles used in metadata and the hero. */
  roles: string[];
  yearsOfExperience: string;
  /** Region-level location only, never a street address. */
  location: string;
  relocation: {
    open: boolean;
    preferences: string[];
  };
  /** One-paragraph professional summary, taken from the CV. */
  summary: string;
  /** Short intro used in the hero and meta description. */
  intro: string;
  /** What the person is learning now. Rendered as a "currently" note. */
  currentlyExploring: string[];
}

export interface ContactInfo {
  /** Public contact email. Leave `null` to hide email everywhere. */
  email: string | null;
  /**
   * Public social / code profiles. Empty by default because the CV lists none.
   * Add entries such as { label: "GitHub", href: "https://github.com/..." }.
   */
  links: { label: string; href: string }[];
}

export interface SkillGroup {
  id: string;
  label: string;
  icon: IconName;
  items: { name: string; learning?: boolean }[];
}

export interface ExperienceRole {
  id: string;
  title: string;
  company: string;
  start: string;
  end: string;
  current?: boolean;
  /** Short context line describing the scope of the role. */
  focus: string;
  highlights: string[];
  tags: string[];
}

export interface ArchitectureNode {
  id: string;
  label: string;
  tech?: string;
  icon: IconName;
  note?: string;
}

export interface ArchitectureLayer {
  id: string;
  label: string;
  nodes: ArchitectureNode[];
}

export interface ArchitectureDiagram {
  id: string;
  /** Project id this diagram belongs to. */
  projectId: string;
  title: string;
  description: string;
  layers: ArchitectureLayer[];
  /** Flow descriptions between layers, read top to bottom. */
  flows: string[];
}

export interface Project {
  id: string;
  title: string;
  category: string;
  icon: IconName;
  summary: string;
  stack: string[];
  contributions: string[];
  /** Optional public links. The CV lists none, so these stay empty. */
  links?: { label: string; href: string }[];
}

export interface Achievement {
  id: string;
  /** Numeric part, used for the count-up animation. */
  value: number;
  prefix?: string;
  suffix?: string;
  label: string;
  context: string;
  roleId: string;
}

export interface Education {
  id: string;
  degree: string;
  institution: string;
  university?: string;
  year: string;
  grade?: string;
}

export interface Certification {
  id: string;
  name: string;
  issuer: string;
  year?: string;
  href?: string;
}

export interface EngineeringPrinciple {
  id: string;
  title: string;
  icon: IconName;
  body: string;
}

export interface ResumeConfig {
  /** Show the printable HTML résumé at /resume. */
  printable: boolean;
  /**
   * Optional path to a public, already-redacted PDF inside /public,
   * e.g. "/resume.pdf". Leave `null` to hide the PDF button.
   * Never point this at the private CV in /documents.
   */
  pdfPath: string | null;
}

export interface PortfolioData {
  profile: Profile;
  contact: ContactInfo;
  skills: SkillGroup[];
  experience: ExperienceRole[];
  achievements: Achievement[];
  projects: Project[];
  architecture: ArchitectureDiagram[];
  principles: EngineeringPrinciple[];
  education: Education[];
  certifications: Certification[];
  additional: string[];
  resume: ResumeConfig;
}
