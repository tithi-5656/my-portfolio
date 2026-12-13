"use client";

import { AnimatePresence, m } from "framer-motion";
import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { LayerDiagram } from "@/components/architecture/LayerDiagram";
import { cn } from "@/lib/cn";
import type { ArchitectureDiagram } from "@/types/portfolio";

/** Tabbed switcher between system diagrams (WAI-ARIA tabs pattern). */
export function ArchitectureExplorer({ diagrams }: { diagrams: ArchitectureDiagram[] }) {
  const [selected, setSelected] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  // Deep links such as "#arch-meeting" (used by project cards) open that tab.
  useEffect(() => {
    const sync = () => {
      const i = diagrams.findIndex((d) => `#${d.id}` === window.location.hash);
      if (i >= 0) setSelected(i);
    };
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, [diagrams]);

  function onKeyDown(e: KeyboardEvent<HTMLButtonElement>) {
    const last = diagrams.length - 1;
    let next = selected;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") next = selected === last ? 0 : selected + 1;
    else if (e.key === "ArrowLeft" || e.key === "ArrowUp") next = selected === 0 ? last : selected - 1;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = last;
    else return;
    e.preventDefault();
    setSelected(next);
    tabs.current[next]?.focus();
  }

  const d = diagrams[selected];

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,20rem)_1fr] lg:gap-10">
      <div>
        <div role="tablist" aria-label="Systems" aria-orientation="vertical" className="flex flex-col gap-2">
          {diagrams.map((diagram, i) => {
            const active = i === selected;
            return (
              <button
                key={diagram.id}
                id={diagram.id}
                ref={(el) => {
                  tabs.current[i] = el;
                }}
                role="tab"
                type="button"
                aria-selected={active}
                aria-controls={`${diagram.id}-panel`}
                tabIndex={active ? 0 : -1}
                onClick={() => setSelected(i)}
                onKeyDown={onKeyDown}
                className={cn(
                  "relative scroll-mt-28 rounded-2xl border p-5 text-left transition-colors",
                  active ? "border-ink bg-surface" : "border-line hover:border-line-strong",
                )}
              >
                <span className="font-mono text-xs text-muted">{String(i + 1).padStart(2, "0")}</span>
                <span className="mt-1 block font-medium text-ink">{diagram.title}</span>
                <span className="mt-1 block text-sm leading-snug text-muted">{diagram.description}</span>
                {active ? (
                  <m.span
                    layoutId="arch-indicator"
                    aria-hidden="true"
                    className="absolute top-5 bottom-5 left-0 w-0.5 rounded-full bg-accent"
                  />
                ) : null}
              </button>
            );
          })}
        </div>

        <div className="mt-8 hidden lg:block">
          <h3 className="font-mono text-[0.7rem] tracking-[0.16em] text-muted uppercase">How it flows</h3>
          <ol className="mt-4 space-y-3 text-sm leading-relaxed text-ink/85">
            {d.flows.map((f, i) => (
              <li key={f} className="flex gap-3">
                <span className="font-mono text-xs text-accent">{i + 1}</span>
                {f}
              </li>
            ))}
          </ol>
        </div>
      </div>

      <div
        id={`${d.id}-panel`}
        role="tabpanel"
        aria-labelledby={d.id}
        tabIndex={0}
        className="relative min-w-0 rounded-3xl border border-line bg-surface-2/60 p-4 sm:p-6"
      >
        <div aria-hidden="true" className="blueprint pointer-events-none absolute inset-0 rounded-3xl opacity-60" />
        <AnimatePresence mode="wait" initial={false}>
          <m.div
            key={d.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            <LayerDiagram diagram={d} />
            <ol className="mt-6 space-y-2 text-sm leading-relaxed text-ink/85 lg:hidden">
              {d.flows.map((f, i) => (
                <li key={f} className="flex gap-3">
                  <span className="font-mono text-xs text-accent">{i + 1}</span>
                  {f}
                </li>
              ))}
            </ol>
          </m.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
