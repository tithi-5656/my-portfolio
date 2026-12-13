"use client";

import { m } from "framer-motion";
import { portfolio } from "@/data/portfolio";

const { profile, skills } = portfolio;

const pick = (id: string, limit = 4) =>
  (skills.find((g) => g.id === id)?.items ?? [])
    .filter((i) => !i.learning)
    .slice(0, limit)
    .map((i) => i.name);

const stack: [string, string[]][] = (
  [
    ["frontend", pick("frontend", 2)],
    ["backend", [...pick("backend", 2), "PHP"]],
    ["data", pick("data", 3)],
    ["realtime", pick("realtime", 3)],
  ] as [string, string[]][]
).filter(([, v]) => v.length > 0);

const line = {
  hidden: { opacity: 0, x: -6 },
  show: { opacity: 1, x: 0, transition: { duration: 0.35 } },
};

/**
 * Decorative "terminal" summarising the stack from the CV.
 * The content is real text (readable by screen readers and crawlers).
 */
export function StackTerminal() {
  return (
    <m.figure
      initial={{ opacity: 0, y: 24, rotate: 0.6 }}
      animate={{ opacity: 1, y: 0, rotate: 0 }}
      transition={{ duration: 0.9, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
      className="relative w-full min-w-0 rounded-2xl border border-line bg-surface shadow-card"
      aria-label="Technology summary"
    >
      <div className="flex items-center gap-2 border-b border-line px-4 py-3">
        <span className="size-2.5 rounded-full bg-line-strong" />
        <span className="size-2.5 rounded-full bg-line-strong" />
        <span className="size-2.5 rounded-full bg-accent/70" />
        <span className="ml-3 truncate font-mono text-[0.7rem] text-muted">~/tithi — zsh</span>
      </div>

      <m.div
        initial="hidden"
        animate="show"
        variants={{ hidden: {}, show: { transition: { staggerChildren: 0.11, delayChildren: 0.7 } } }}
        className="overflow-x-auto p-5 font-mono text-[0.78rem] leading-relaxed sm:p-6 sm:text-[0.82rem]"
      >
        <m.p variants={line}>
          <span className="text-accent">$</span> whoami
        </m.p>
        <m.p variants={line} className="text-muted">
          {profile.name.toLowerCase()} — {profile.roles.join(" · ").toLowerCase()}
        </m.p>

        <m.p variants={line} className="mt-4">
          <span className="text-accent">$</span> cat stack.json
        </m.p>
        <m.div variants={line} className="text-muted">
          {"{"}
          {stack.map(([k, v], i) => (
            <div key={k} className="pl-4">
              <span className="text-ink">&quot;{k}&quot;</span>: [
              {v.map((s, j) => (
                <span key={s}>
                  <span className="text-accent">&quot;{s}&quot;</span>
                  {j < v.length - 1 ? ", " : ""}
                </span>
              ))}
              ]{i < stack.length - 1 ? "," : ""}
            </div>
          ))}
          {"}"}
        </m.div>

        <m.p variants={line} className="mt-4">
          <span className="text-accent">$</span> status --relocation
        </m.p>
        <m.p variants={line} className="text-muted">
          <span className="text-accent">●</span>{" "}
          {profile.relocation.open
            ? `open → ${profile.relocation.preferences.join(" · ")}`
            : profile.location}
        </m.p>

        {profile.currentlyExploring.length ? (
          <>
            <m.p variants={line} className="mt-4">
              <span className="text-accent">$</span> now --learning
            </m.p>
            <m.p variants={line} className="text-muted">
              {profile.currentlyExploring.slice(0, 2).join(" + ")}
              <span aria-hidden="true" className="caret ml-1 inline-block h-[1.1em] w-[0.55em] translate-y-[0.2em] bg-accent" />
            </m.p>
          </>
        ) : null}
      </m.div>
    </m.figure>
  );
}
