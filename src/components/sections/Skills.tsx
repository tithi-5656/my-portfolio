import { sectionIndex } from "@/lib/site";
import { portfolio } from "@/data/portfolio";
import { Icon } from "@/lib/icons";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { Tag } from "@/components/ui/Tag";

/** Stretch a lone last card so the grid never ends with an orphan. */
function lastRowClass(i: number, total: number) {
  if (i !== total - 1) return "";
  const sm = total % 2 === 1 ? "sm:col-span-2" : "";
  const lg = total % 3 === 1 ? "lg:col-span-3" : total % 3 === 2 ? "" : "lg:col-span-1";
  return `${sm} ${lg}`;
}

export function Skills() {
  const { skills } = portfolio;
  if (!skills.length) return null;

  return (
    <Section
      id="skills"
      index={sectionIndex("skills")}
      eyebrow="Technical skills"
      title="A full-stack toolkit, frontend to database."
      intro="Grouped as they appear in my CV. Items marked “learning” are areas I am actively building up."
    >
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {skills.map((group, i) => (
          <Reveal
            as="article"
            key={group.id}
            delay={0.04 * (i % 3)}
            className={`${lastRowClass(i, skills.length)} group relative flex flex-col rounded-2xl border border-line bg-surface p-6 transition-[border-color,transform] duration-300 hover:-translate-y-1 hover:border-line-strong`}
          >
            <header className="flex items-center justify-between">
              <h3 className="flex items-center gap-3 text-lg font-medium">
                <span className="grid size-10 place-items-center rounded-xl bg-accent-soft text-accent">
                  <Icon name={group.icon} className="size-5" />
                </span>
                {group.label}
              </h3>
              <span className="font-mono text-xs text-muted" aria-label={`${group.items.length} skills`}>
                {String(group.items.length).padStart(2, "0")}
              </span>
            </header>
            <ul className="mt-5 flex flex-wrap gap-2" aria-label={`${group.label} skills`}>
              {group.items.map((item) => (
                <li key={item.name}>
                  {item.learning ? (
                    <Tag tone="dashed">
                      {item.name}
                      <span className="text-accent">· learning</span>
                    </Tag>
                  ) : (
                    <Tag>{item.name}</Tag>
                  )}
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
