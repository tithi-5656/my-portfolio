import { sectionIndex } from "@/lib/site";
import { Fragment } from "react";
import { portfolio } from "@/data/portfolio";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { Tag } from "@/components/ui/Tag";

/** Emphasise the approximate figures already stated in a CV bullet. */
function emphasiseMetrics(text: string) {
  const parts = text.split(/(approximately \d+%|\d+\+ web applications)/g);
  return parts.map((part, i) =>
    i % 2 === 1 ? (
      <strong key={i} className="font-medium text-ink decoration-accent/50 decoration-2 underline-offset-4 [text-decoration-line:underline]">
        {part}
      </strong>
    ) : (
      <Fragment key={i}>{part}</Fragment>
    ),
  );
}

export function Experience() {
  const { experience } = portfolio;
  if (!experience.length) return null;

  return (
    <Section
      id="experience"
      index={sectionIndex("experience")}
      eyebrow="Experience"
      title={`${portfolio.profile.yearsOfExperience} years of shipping web applications.`}
      intro={`${experience.length} companies, from full-cycle client projects to architecting large-scale applications as a ${experience[0].title.toLowerCase()}.`}
    >
      <ol className="relative">
        {experience.map((role, i) => (
          <Reveal
            as="li"
            key={role.id}
            className="relative grid gap-4 border-t border-line py-10 md:grid-cols-[minmax(0,14rem)_1fr] md:gap-10"
          >
            <div className="flex flex-row items-center gap-3 md:flex-col md:items-start md:gap-3">
              <p className="font-mono text-sm text-ink">
                <time>{role.start}</time>
                <span aria-hidden="true" className="text-muted"> — </span>
                <span className="sr-only"> to </span>
                <time>{role.end}</time>
              </p>
              {role.current ? (
                <Tag tone="accent">
                  <span className="size-1.5 rounded-full bg-accent" aria-hidden="true" />
                  Current role
                </Tag>
              ) : (
                <span className="font-mono text-xs text-muted" aria-hidden="true">
                  {String(experience.length - i).padStart(2, "0")}
                </span>
              )}
            </div>

            <div>
              <h3 className="font-display text-3xl leading-tight tracking-tight sm:text-4xl">{role.title}</h3>
              <p className="mt-1 text-base text-accent">{role.company}</p>
              <p className="mt-4 max-w-2xl text-muted">{role.focus}</p>

              <ul className="mt-6 max-w-3xl space-y-3">
                {role.highlights.map((h) => (
                  <li key={h} className="relative pl-6 leading-relaxed text-ink/85">
                    <span aria-hidden="true" className="absolute top-[0.7em] left-0 h-px w-3 bg-accent" />
                    {emphasiseMetrics(h)}
                  </li>
                ))}
              </ul>

              {role.tags.length ? (
                <ul className="mt-6 flex flex-wrap gap-2" aria-label="Focus areas">
                  {role.tags.map((t) => (
                    <li key={t}>
                      <Tag>{t}</Tag>
                    </li>
                  ))}
                </ul>
              ) : null}
            </div>
          </Reveal>
        ))}
      </ol>
    </Section>
  );
}
