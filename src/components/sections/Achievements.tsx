import { sectionIndex } from "@/lib/site";
import { Award } from "lucide-react";
import { portfolio } from "@/data/portfolio";
import { CountUp } from "@/components/ui/CountUp";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";

export function Achievements() {
  const { achievements, certifications, experience } = portfolio;
  if (!achievements.length && !certifications.length) return null;

  const company = (roleId: string) => experience.find((e) => e.id === roleId)?.company ?? "";

  return (
    <Section
      id="achievements"
      index={sectionIndex("achievements")}
      eyebrow={certifications.length ? "Certifications & achievements" : "Achievements"}
      title="Measured impact."
      intro="Outcomes recorded in my CV. The figures are approximate, as stated there."
    >
      {achievements.length ? (
        <ul className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {achievements.map((a, i) => (
            <Reveal
              as="li"
              key={a.id}
              delay={0.05 * (i % 3)}
              className={`group relative bg-surface p-7 transition-colors hover:bg-surface-2 ${i === 0 ? "lg:row-span-2 lg:flex lg:flex-col lg:justify-between" : ""}`}
            >
              <p
                className={`font-display leading-none tracking-tight text-accent ${i === 0 ? "text-7xl sm:text-8xl lg:text-9xl" : "text-6xl"}`}
              >
                <CountUp value={a.value} prefix={a.prefix} suffix={a.suffix} />
              </p>
              <div className={i === 0 ? "mt-6 lg:mt-0" : "mt-5"}>
                <h3 className="text-lg font-medium text-ink">{a.label}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{a.context}</p>
                <p className="mt-4 font-mono text-[0.7rem] tracking-[0.14em] text-muted uppercase">{company(a.roleId)}</p>
              </div>
            </Reveal>
          ))}
        </ul>
      ) : null}

      {certifications.length ? (
        <div className="mt-14">
          <Reveal>
            <h3 className="font-mono text-xs tracking-[0.16em] text-muted uppercase">Certifications</h3>
          </Reveal>
          <ul className="mt-6 grid gap-4 sm:grid-cols-2">
            {certifications.map((c) => (
              <Reveal as="li" key={c.id} className="flex items-start gap-4 rounded-2xl border border-line bg-surface p-5">
                <Award className="mt-0.5 size-5 shrink-0 text-accent" aria-hidden="true" />
                <div>
                  <p className="font-medium">
                    {c.href ? (
                      <a href={c.href} target="_blank" rel="noopener noreferrer" className="hover:text-accent">
                        {c.name}
                      </a>
                    ) : (
                      c.name
                    )}
                  </p>
                  <p className="text-sm text-muted">
                    {c.issuer}
                    {c.year ? ` · ${c.year}` : ""}
                  </p>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      ) : null}
    </Section>
  );
}
