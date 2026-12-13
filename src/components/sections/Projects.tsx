import { ArrowUpRight, Network } from "lucide-react";
import { portfolio } from "@/data/portfolio";
import { Icon } from "@/lib/icons";
import { sectionIndex } from "@/lib/site";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { Spotlight } from "@/components/ui/Spotlight";
import { Tag } from "@/components/ui/Tag";

export function Projects() {
  const { projects, architecture } = portfolio;
  if (!projects.length) return null;

  return (
    <Section
      id="projects"
      index={sectionIndex("projects")}
      eyebrow="Projects & case studies"
      title="Selected work."
      intro="Real-time collaboration, multi-service business tooling, logistics and on-demand ordering: what each product needed and what I built."
    >
      <ul className="grid gap-5 md:grid-cols-2">
        {projects.map((project, i) => {
          const diagram = architecture.find((a) => a.projectId === project.id);
          return (
            <Reveal as="li" key={project.id} delay={0.05 * (i % 2)} className="h-full">
              <Spotlight className="flex h-full flex-col rounded-3xl border border-line bg-surface p-6 transition-colors duration-300 hover:border-line-strong sm:p-8">
                <article aria-labelledby={`${project.id}-title`} className="flex h-full flex-col">
                  <header className="flex items-start justify-between gap-4">
                    <span className="grid size-12 place-items-center rounded-2xl border border-line bg-bg text-accent transition-transform duration-500 group-hover/spot:-rotate-6">
                      <Icon name={project.icon} className="size-5" />
                    </span>
                    <span className="font-mono text-xs text-muted">
                      {String(i + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}
                    </span>
                  </header>

                  <p className="mt-8 font-mono text-[0.7rem] tracking-[0.16em] text-accent uppercase">{project.category}</p>
                  <h3 id={`${project.id}-title`} className="mt-2 font-display text-3xl leading-tight tracking-tight sm:text-[2.1rem]">
                    {project.title}
                  </h3>
                  <p className="mt-3 leading-relaxed text-muted">{project.summary}</p>

                  <div className="mt-6 border-t border-dashed border-line pt-5">
                    <h4 className="font-mono text-[0.7rem] tracking-[0.16em] text-muted uppercase">What I built</h4>
                    <ul className="mt-3 space-y-2.5 text-[0.95rem] leading-relaxed text-ink/85">
                      {project.contributions.map((c) => (
                        <li key={c} className="relative pl-5">
                          <span aria-hidden="true" className="absolute top-[0.65em] left-0 size-1.5 rounded-full bg-accent" />
                          {c}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-auto pt-7">
                    <ul className="flex flex-wrap gap-2" aria-label="Technology stack">
                      {project.stack.map((s) => (
                        <li key={s}>
                          <Tag>{s}</Tag>
                        </li>
                      ))}
                    </ul>

                    {diagram || project.links?.length ? (
                      <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm font-medium">
                        {diagram ? (
                          <a href={`#${diagram.id}`} className="group/link inline-flex items-center gap-1.5 text-ink hover:text-accent">
                            <Network className="size-4" aria-hidden="true" />
                            View architecture
                            <span className="sr-only"> of {project.title}</span>
                          </a>
                        ) : null}
                        {project.links?.map((l) => (
                          <a
                            key={l.href}
                            href={l.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-ink hover:text-accent"
                          >
                            {l.label}
                            <ArrowUpRight className="size-4" aria-hidden="true" />
                          </a>
                        ))}
                      </div>
                    ) : null}
                  </div>
                </article>
              </Spotlight>
            </Reveal>
          );
        })}
      </ul>
    </Section>
  );
}
