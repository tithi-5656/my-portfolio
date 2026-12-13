import { portfolio } from "@/data/portfolio";
import { siteUrl } from "@/lib/site";

/** schema.org Person data. Deliberately excludes phone and street address. */
export function personJsonLd() {
  const { profile, contact, experience, education } = portfolio;
  const current = experience.find((e) => e.current);
  const skills = portfolio.skills.flatMap((g) => g.items.filter((i) => !i.learning).map((i) => i.name));

  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    url: siteUrl,
    jobTitle: profile.headline,
    description: profile.summary,
    ...(contact.email ? { email: `mailto:${contact.email}` } : {}),
    address: {
      "@type": "PostalAddress",
      addressRegion: "West Bengal",
      addressCountry: "IN",
    },
    ...(current ? { worksFor: { "@type": "Organization", name: current.company } } : {}),
    alumniOf: education.map((e) => ({ "@type": "CollegeOrUniversity", name: e.institution })),
    knowsAbout: skills,
    ...(contact.links.length ? { sameAs: contact.links.map((l) => l.href) } : {}),
  };
}
