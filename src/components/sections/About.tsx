import { sectionIndex } from "@/lib/site";
import { portfolio } from "@/data/portfolio";
import { Icon } from "@/lib/icons";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { Tag } from "@/components/ui/Tag";

export function About() {
  const { profile, principles, additional, experience } = portfolio;
  if (!profile.summary) return null;

  const current = experience.find((e) => e.current);
  const facts = [
    current ? { k: "Currently", v: `${current.title}, ${current.company}` } : null,
    { k: "Experience", v: `${profile.yearsOfExperience} years` },
    { k: "Based in", v: profile.location },
    profile.relocation.open
      ? { k: "Open to", v: profile.relocation.preferences.join(" · ") }
      : null,
  ].filter((f): f is { k: string; v: string } => f !== null);

  // The last "additional" line in the CV repeats the learning focus shown below.
  const extra = additional.filter((a) => !/currently expanding/i.test(a));

  return (
    <Section
      id="about"
      index={sectionIndex("about")}
      eyebrow="About"
      title={
        <>
          From product requirements to <em className="text-accent">fast, maintainable</em> software.
        </>
      }
    >
      <div className="grid gap-12 md:grid-cols-[minmax(0,14rem)_1fr] md:gap-10">
        <Reveal>
          <dl className="space-y-5 text-sm">
            {facts.map((f) => (
              <div key={f.k}>
                <dt className="font-mono text-[0.7rem] tracking-[0.16em] text-muted uppercase">{f.k}</dt>
                <dd className="mt-1 text-ink">{f.v}</dd>
              </div>
            ))}
          </dl>
        </Reveal>

        <div>
          <Reveal>
            <p className="max-w-3xl text-xl leading-relaxed text-pretty sm:text-2xl sm:leading-relaxed">
              {profile.summary}
            </p>
            {extra.length ? (
              <ul className="mt-6 max-w-3xl space-y-2 text-muted">
                {extra.map((a) => (
                  <li key={a}>{a}</li>
                ))}
              </ul>
            ) : null}
          </Reveal>

          {profile.currentlyExploring.length ? (
            <Reveal delay={0.05} className="mt-10 rounded-2xl border border-dashed border-line-strong p-5 sm:p-6">
              <p className="flex items-center gap-2 font-mono text-xs tracking-[0.16em] text-muted uppercase">
                <Icon name="sparkles" className="size-4 text-accent" />
                Currently exploring
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {profile.currentlyExploring.map((c) => (
                  <Tag key={c} tone="accent">
                    {c}
                  </Tag>
                ))}
              </div>
            </Reveal>
          ) : null}

          {principles.length ? (
            <div className="mt-16">
              <Reveal>
                <h3 className="font-mono text-xs tracking-[0.16em] text-muted uppercase">How I work</h3>
              </Reveal>
              <ul className="mt-6 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
                {principles.map((p, i) => (
                  <Reveal as="li" key={p.id} delay={0.04 * i} className="group bg-surface p-6 transition-colors hover:bg-surface-2">
                    <Icon name={p.icon} className="size-5 text-accent transition-transform duration-300 group-hover:-translate-y-0.5" />
                    <h4 className="mt-4 font-medium text-ink">{p.title}</h4>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{p.body}</p>
                  </Reveal>
                ))}
              </ul>
            </div>
          ) : null}
        </div>
      </div>
    </Section>
  );
}
