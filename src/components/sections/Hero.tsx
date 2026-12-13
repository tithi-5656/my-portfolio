import { ArrowDown, ArrowUpRight, FileText, MapPin } from "lucide-react";
import { portfolio } from "@/data/portfolio";
import { AnchorButton, LinkButton } from "@/components/ui/Button";
import { HeroIntro } from "@/components/sections/HeroIntro";
import { StackTerminal } from "@/components/sections/StackTerminal";

export function Hero() {
  const { profile, experience, projects, education, resume } = portfolio;
  const firstName = profile.name.split(" ")[0];
  const lastName = profile.name.split(" ").slice(1).join(" ");

  const stats = [
    { value: profile.yearsOfExperience, label: "Years building for the web" },
    { value: String(experience.length), label: "Companies" },
    { value: String(projects.length), label: "Selected projects" },
    ...(education[0] ? [{ value: "B.Tech", label: "Computer Science & Engineering" }] : []),
  ];

  return (
    <section id="home" aria-labelledby="home-heading" className="grain relative overflow-hidden pt-28 pb-16 sm:pt-36 sm:pb-24">
      <div aria-hidden="true" className="blueprint fade-mask pointer-events-none absolute inset-0" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 right-[-10%] size-[36rem] rounded-full bg-accent/10 blur-3xl"
      />

      <div className="relative mx-auto grid max-w-6xl gap-14 px-4 sm:px-6 lg:grid-cols-[1.15fr_1fr] lg:items-center lg:gap-12 lg:px-8">
        <HeroIntro>
          <p className="flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-xs tracking-[0.16em] text-muted uppercase">
            <span className="inline-flex items-center gap-2 text-ink">
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-60 motion-reduce:hidden" />
                <span className="relative inline-flex size-2 rounded-full bg-accent" />
              </span>
              {profile.headline}
            </span>
            <span aria-hidden="true" className="text-line-strong">/</span>
            <span>{profile.yearsOfExperience} years</span>
          </p>

          <h1 id="home-heading" className="mt-6 font-display text-[clamp(3.5rem,11vw,7.75rem)] leading-[0.88] tracking-[-0.03em]">
            {firstName}
            <br />
            <span className="italic text-accent">{lastName}</span>
          </h1>

          <p className="mt-7 max-w-xl text-lg leading-relaxed text-pretty text-muted sm:text-xl">{profile.intro}</p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <a href="#projects" className="group inline-flex items-center justify-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-bg transition-colors hover:bg-accent hover:text-accent-contrast">
              View selected work
              <ArrowDown className="size-4 transition-transform group-hover:translate-y-0.5" aria-hidden="true" />
            </a>
            {resume.pdfPath ? (
              <AnchorButton variant="secondary" href={resume.pdfPath} download>
                <FileText className="size-4" aria-hidden="true" /> Download résumé
              </AnchorButton>
            ) : resume.printable ? (
              <LinkButton variant="secondary" href="/resume">
                <FileText className="size-4" aria-hidden="true" /> Résumé
              </LinkButton>
            ) : null}
            {portfolio.contact.email ? (
              <a href="#contact" className="group inline-flex items-center gap-1.5 px-3 py-2.5 text-sm font-medium text-ink hover:text-accent">
                Get in touch
                <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
              </a>
            ) : null}
          </div>

          <p className="mt-8 inline-flex items-center gap-2 text-sm text-muted">
            <MapPin className="size-4 text-accent" aria-hidden="true" />
            {profile.location}
            {profile.relocation.open ? (
              <span>· open to {profile.relocation.preferences.join(", ")}</span>
            ) : null}
          </p>
        </HeroIntro>

        <StackTerminal />
      </div>

      <dl className="relative mx-auto mt-16 grid max-w-6xl grid-cols-2 gap-px overflow-hidden px-4 sm:mt-20 sm:px-6 md:grid-cols-4 lg:px-8">
        {stats.map((s) => (
          <div key={s.label} className="flex flex-col-reverse border-t border-line py-5 pr-4">
            <dt className="mt-1 text-xs leading-snug text-muted sm:text-sm">{s.label}</dt>
            <dd className="font-display text-4xl tracking-tight sm:text-5xl">{s.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
