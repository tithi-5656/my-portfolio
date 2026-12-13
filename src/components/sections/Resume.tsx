import { Download, FileText } from "lucide-react";
import { portfolio } from "@/data/portfolio";
import { sectionIndex } from "@/lib/site";
import { AnchorButton, LinkButton } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";

export function Resume() {
  const { resume, profile } = portfolio;
  if (!resume.printable && !resume.pdfPath) return null;

  return (
    <section id="resume" aria-labelledby="resume-heading" className="py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal className="grain relative overflow-hidden rounded-[2rem] bg-ink px-6 py-12 text-bg sm:px-12 sm:py-16">
          <div aria-hidden="true" className="absolute -right-24 -bottom-24 size-80 rounded-full bg-accent/30 blur-3xl" />
          <div className="relative grid gap-8 md:grid-cols-[1fr_auto] md:items-end">
            <div>
              <p className="font-mono text-xs tracking-[0.18em] uppercase opacity-70">
                <span className="font-semibold">{sectionIndex("resume")}</span> / Résumé
              </p>
              <h2 id="resume-heading" className="mt-4 max-w-2xl font-display text-4xl leading-[1.05] tracking-tight sm:text-5xl">
                The full story on one page.
              </h2>
              <p className="mt-4 max-w-xl opacity-75">
                {profile.headline} · {profile.yearsOfExperience} years. A print-ready résumé generated from the same
                data as this site. Save it as PDF from your browser.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              {resume.pdfPath ? (
                <AnchorButton href={resume.pdfPath} download variant="accent">
                  <Download className="size-4" aria-hidden="true" /> Download PDF
                </AnchorButton>
              ) : null}
              {resume.printable ? (
                <LinkButton href="/resume" variant={resume.pdfPath ? "outline-inverse" : "accent"}>
                  <FileText className="size-4" aria-hidden="true" /> Open printable résumé
                </LinkButton>
              ) : null}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
