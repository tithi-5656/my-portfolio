import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Reveal } from "@/components/ui/Reveal";

interface SectionProps {
  id: string;
  index: string;
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  children: ReactNode;
  className?: string;
}

/** Standard section shell: numbered eyebrow, display heading, optional intro. */
export function Section({ id, index, eyebrow, title, intro, children, className }: SectionProps) {
  const headingId = `${id}-heading`;
  return (
    <section id={id} aria-labelledby={headingId} className={cn("relative py-20 sm:py-28", className)}>
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mb-12 grid gap-6 border-t border-line pt-6 md:grid-cols-[minmax(0,14rem)_1fr] md:gap-10">
          <p className="font-mono text-xs tracking-[0.18em] text-muted uppercase">
            <span className="text-accent">{index}</span>
            <span aria-hidden="true"> / </span>
            {eyebrow}
          </p>
          <div>
            <h2
              id={headingId}
              className="font-display text-4xl leading-[1.05] tracking-tight text-balance sm:text-5xl"
            >
              {title}
            </h2>
            {intro ? (
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-pretty text-muted sm:text-lg">
                {intro}
              </p>
            ) : null}
          </div>
        </Reveal>
        {children}
      </div>
    </section>
  );
}
