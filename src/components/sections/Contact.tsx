import { ArrowUpRight, Mail, MapPin, Plane } from "lucide-react";
import { portfolio } from "@/data/portfolio";
import { sectionIndex } from "@/lib/site";
import { ContactForm } from "@/components/sections/ContactForm";
import { CopyButton } from "@/components/ui/CopyButton";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";

export function Contact() {
  const { contact, profile } = portfolio;
  if (!contact.email && !contact.links.length) return null;

  return (
    <Section
      id="contact"
      index={sectionIndex("contact")}
      eyebrow="Contact"
      title={
        <>
          Building something that needs a <em className="text-accent">senior full-stack</em> hand?
        </>
      }
      intro="I’m happy to talk about full-time roles, especially in Hyderabad, Bangalore, Pune or remote."
    >
      <div className="grid gap-8 lg:grid-cols-[minmax(0,22rem)_1fr] lg:gap-10">
        <Reveal className="space-y-4">
          {contact.email ? (
            <div className="rounded-3xl border border-line bg-surface p-6">
              <p className="flex items-center gap-2 font-mono text-[0.7rem] tracking-[0.16em] text-muted uppercase">
                <Mail className="size-4 text-accent" aria-hidden="true" /> Email
              </p>
              <a
                href={`mailto:${contact.email}`}
                className="mt-3 block font-display text-2xl break-all text-ink transition-colors hover:text-accent sm:text-[1.7rem]"
              >
                {contact.email}
              </a>
              <CopyButton value={contact.email} label="Copy email address" className="mt-4" />
            </div>
          ) : null}

          <div className="rounded-3xl border border-line bg-surface p-6">
            <p className="flex items-center gap-2 font-mono text-[0.7rem] tracking-[0.16em] text-muted uppercase">
              <MapPin className="size-4 text-accent" aria-hidden="true" /> Location
            </p>
            <p className="mt-3 text-lg">{profile.location}</p>
            {profile.relocation.open ? (
              <>
                <p className="mt-5 flex items-center gap-2 font-mono text-[0.7rem] tracking-[0.16em] text-muted uppercase">
                  <Plane className="size-4 text-accent" aria-hidden="true" /> Open to relocation
                </p>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {profile.relocation.preferences.map((p) => (
                    <li key={p} className="rounded-full border border-line px-3 py-1 text-sm">
                      {p}
                    </li>
                  ))}
                </ul>
              </>
            ) : null}
          </div>

          {contact.links.length ? (
            <ul className="rounded-3xl border border-line bg-surface p-2">
              {contact.links.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between rounded-2xl px-4 py-3 hover:bg-surface-2"
                  >
                    {l.label}
                    <ArrowUpRight className="size-4 text-muted" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          ) : null}
        </Reveal>

        {contact.email ? (
          <Reveal delay={0.08}>
            <ContactForm email={contact.email} />
          </Reveal>
        ) : null}
      </div>
    </Section>
  );
}
