import { GraduationCap } from "lucide-react";
import { portfolio } from "@/data/portfolio";
import { sectionIndex } from "@/lib/site";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";

export function Education() {
  const { education } = portfolio;
  if (!education.length) return null;

  return (
    <Section id="education" index={sectionIndex("education")} eyebrow="Education" title="Foundations in computer science.">
      <ul className="grid gap-5">
        {education.map((e) => (
          <Reveal
            as="li"
            key={e.id}
            className="grid gap-6 rounded-3xl border border-line bg-surface p-6 sm:grid-cols-[auto_1fr_auto] sm:items-center sm:p-8"
          >
            <span className="grid size-14 place-items-center rounded-2xl bg-accent-soft text-accent">
              <GraduationCap className="size-6" aria-hidden="true" />
            </span>
            <div>
              <h3 className="font-display text-2xl leading-tight tracking-tight sm:text-3xl">{e.degree}</h3>
              <p className="mt-1 text-muted">
                {e.institution}
                {e.university ? <span>, {e.university}</span> : null}
              </p>
            </div>
            <dl className="flex gap-8 sm:text-right">
              <div>
                <dt className="font-mono text-[0.7rem] tracking-[0.16em] text-muted uppercase">Year</dt>
                <dd className="mt-1 font-display text-3xl">{e.year}</dd>
              </div>
              {e.grade ? (
                <div>
                  <dt className="font-mono text-[0.7rem] tracking-[0.16em] text-muted uppercase">Grade</dt>
                  <dd className="mt-1 font-display text-3xl">{e.grade.replace(/^DGPA\s*/i, "")}</dd>
                  <dd className="font-mono text-[0.7rem] text-muted">DGPA</dd>
                </div>
              ) : null}
            </dl>
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}
