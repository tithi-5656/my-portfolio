import { portfolio } from "@/data/portfolio";

/**
 * Site-level configuration derived from portfolio data.
 * Set NEXT_PUBLIC_SITE_URL in production so canonical URLs, the sitemap and
 * Open Graph tags point at the real domain.
 */
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(
  /\/$/,
  "",
);

const { profile } = portfolio;

export const siteConfig = {
  name: profile.name,
  title: `${profile.name} | ${profile.headline}`,
  description: `${profile.headline} with ${profile.yearsOfExperience} years of experience building scalable web applications with React.js, Next.js, PHP and Laravel, plus real-time systems and database performance work.`,
  keywords: [
    profile.name,
    ...profile.roles,
    "React.js",
    "Next.js",
    "Laravel",
    "PHP",
    "JavaScript",
    "Full-stack developer India",
    "Socket.io",
    "PostgreSQL",
    "MySQL",
    "MongoDB",
  ],
  locale: "en_IN",
} as const;

export type SectionId =
  | "home"
  | "about"
  | "skills"
  | "experience"
  | "projects"
  | "architecture"
  | "education"
  | "achievements"
  | "resume"
  | "contact";

export interface NavItem {
  id: SectionId;
  label: string;
}

interface SectionEntry extends NavItem {
  /** Whether the section appears in the header navigation. */
  inNav: boolean;
}

/**
 * Ordered list of page sections that have content. Sections without data are
 * dropped here, so they disappear from both the page numbering and the menu.
 */
export function getSections(): SectionEntry[] {
  const p = portfolio;
  const all: (SectionEntry & { visible: boolean })[] = [
    { id: "about", label: "About", inNav: true, visible: Boolean(p.profile.summary) },
    { id: "skills", label: "Skills", inNav: true, visible: p.skills.length > 0 },
    { id: "experience", label: "Experience", inNav: true, visible: p.experience.length > 0 },
    { id: "projects", label: "Projects", inNav: true, visible: p.projects.length > 0 },
    { id: "architecture", label: "Architecture", inNav: true, visible: p.architecture.length > 0 },
    {
      id: "achievements",
      label: "Impact",
      inNav: true,
      visible: p.achievements.length > 0 || p.certifications.length > 0,
    },
    { id: "education", label: "Education", inNav: true, visible: p.education.length > 0 },
    {
      id: "resume",
      label: "Résumé",
      inNav: false,
      visible: p.resume.printable || Boolean(p.resume.pdfPath),
    },
    {
      id: "contact",
      label: "Contact",
      inNav: true,
      visible: Boolean(p.contact.email) || p.contact.links.length > 0,
    },
  ];
  return all.filter((s) => s.visible).map(({ id, label, inNav }) => ({ id, label, inNav }));
}

/** Navigation entries (visible sections flagged for the menu). */
export function getNavItems(): NavItem[] {
  return getSections()
    .filter((s) => s.inNav)
    .map(({ id, label }) => ({ id, label }));
}

/** Two-digit display number for a section, based on visible sections only. */
export function sectionIndex(id: SectionId): string {
  const i = getSections().findIndex((s) => s.id === id);
  return String(i + 1).padStart(2, "0");
}
