import type { Metadata } from "next";
import { ArrowLeft } from "lucide-react";
import { notFound } from "next/navigation";
import { PrintButton } from "@/components/resume/PrintButton";
import { LinkButton } from "@/components/ui/Button";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { portfolio } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "Résumé",
  description: `Printable résumé of ${portfolio.profile.name}, ${portfolio.profile.headline}.`,
  alternates: { canonical: "/resume" },
};

function Heading({ children }: { children: string }) {
  return (
    <h2 className="mb-3 border-b border-line pb-1.5 font-mono text-[0.7rem] font-medium tracking-[0.18em] text-accent uppercase print:border-neutral-300 print:text-neutral-700">
      {children}
    </h2>
  );
}

/** Print-optimised résumé generated from the public portfolio data. */
export default function ResumePage() {
  const { profile, contact, skills, experience, projects, education, certifications, additional, resume } = portfolio;
  if (!resume.printable) notFound();

  return (
    <div className="min-h-dvh bg-surface-2 py-8 print:bg-white print:py-0">
      <div className="no-print mx-auto mb-6 flex max-w-[52rem] flex-wrap items-center justify-between gap-3 px-4">
        <LinkButton href="/" variant="secondary">
          <ArrowLeft className="size-4" aria-hidden="true" /> Back to portfolio
        </LinkButton>
        <div className="flex items-center gap-3">
          <ThemeToggle />
          <PrintButton />
        </div>
      </div>

      <main
        id="main"
        className="mx-auto max-w-[52rem] bg-surface px-6 py-10 text-[0.92rem] leading-relaxed shadow-card sm:px-12 sm:py-14 print:max-w-none print:bg-white print:p-0 print:text-[10.5pt] print:text-black print:shadow-none"
      >
        <header className="border-b border-line pb-6 print:border-neutral-300">
          <h1 className="font-display text-5xl leading-none tracking-tight">{profile.name}</h1>
          <p className="mt-2 font-medium">{profile.roles.join(" · ")} · {profile.yearsOfExperience} years</p>
          <p className="mt-2 text-muted print:text-neutral-700">
            {[contact.email, profile.location].filter(Boolean).join("  •  ")}
            {profile.relocation.open ? `  •  Open to relocation: ${profile.relocation.preferences.join(", ")}` : ""}
          </p>
        </header>

        <section className="mt-6" aria-labelledby="r-summary">
          <Heading>Professional summary</Heading>
          <p id="r-summary">{profile.summary}</p>
        </section>

        <section className="mt-6">
          <Heading>Technical skills</Heading>
          <dl className="space-y-1">
            {skills.map((g) => (
              <div key={g.id} className="grid grid-cols-[9rem_1fr] gap-3">
                <dt className="font-medium">{g.label}</dt>
                <dd className="text-ink/85">
                  {g.items.map((i) => (i.learning ? `${i.name} (learning)` : i.name)).join(", ")}
                </dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="mt-6">
          <Heading>Professional experience</Heading>
          <div className="space-y-5">
            {experience.map((r) => (
              <article key={r.id} className="break-inside-avoid">
                <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                  <h3 className="font-medium">
                    {r.title} · <span className="text-accent print:text-black">{r.company}</span>
                  </h3>
                  <p className="font-mono text-xs text-muted print:text-neutral-700">
                    {r.start} – {r.end}
                  </p>
                </div>
                <ul className="mt-1.5 list-disc space-y-1 pl-5 marker:text-accent">
                  {r.highlights.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-6">
          <Heading>Selected projects</Heading>
          <div className="space-y-4">
            {projects.map((p) => (
              <article key={p.id} className="break-inside-avoid">
                <h3 className="font-medium">
                  {p.title} <span className="font-normal text-muted print:text-neutral-700">— {p.stack.join(", ")}</span>
                </h3>
                <ul className="mt-1 list-disc space-y-1 pl-5 marker:text-accent">
                  {p.contributions.map((c) => (
                    <li key={c}>{c}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        {education.length ? (
          <section className="mt-6 break-inside-avoid">
            <Heading>Education</Heading>
            {education.map((e) => (
              <p key={e.id}>
                <span className="font-medium">{e.degree}</span> — {e.institution}
                {e.university ? `, ${e.university}` : ""} | {e.year}
                {e.grade ? ` | ${e.grade}` : ""}
              </p>
            ))}
          </section>
        ) : null}

        {certifications.length ? (
          <section className="mt-6 break-inside-avoid">
            <Heading>Certifications</Heading>
            <ul className="list-disc pl-5">
              {certifications.map((c) => (
                <li key={c.id}>
                  {c.name}, {c.issuer}
                  {c.year ? ` (${c.year})` : ""}
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        {additional.length ? (
          <section className="mt-6 break-inside-avoid">
            <Heading>Additional</Heading>
            <ul className="list-disc space-y-1 pl-5 marker:text-accent">
              {additional.map((a) => (
                <li key={a}>{a}</li>
              ))}
            </ul>
          </section>
        ) : null}
      </main>
    </div>
  );
}
