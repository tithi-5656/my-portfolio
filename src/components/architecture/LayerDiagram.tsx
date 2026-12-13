import { Icon } from "@/lib/icons";
import type { ArchitectureDiagram } from "@/types/portfolio";

/** Animated connector between two layers (decorative). */
function Connector() {
  return (
    <div aria-hidden="true" className="flex justify-center py-1">
      <svg width="16" height="36" viewBox="0 0 16 36" className="overflow-visible text-accent">
        <line
          x1="8"
          y1="0"
          x2="8"
          y2="30"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeDasharray="3 4"
          className="[animation:dash_1.2s_linear_infinite] motion-reduce:[animation:none]"
        />
        <path d="M3 27 L8 34 L13 27" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
      </svg>
    </div>
  );
}

/**
 * Top-to-bottom layered view of a system. Rendered as nested lists so the
 * structure is meaningful to assistive technology, not just visually.
 */
export function LayerDiagram({ diagram }: { diagram: ArchitectureDiagram }) {
  return (
    <ol className="w-full min-w-0" aria-label={`${diagram.title} layers`}>
      {diagram.layers.map((layer, li) => (
        <li key={layer.id}>
          {li > 0 ? <Connector /> : null}
          <div className="rounded-2xl border border-line bg-bg/60 p-3 sm:p-4">
            <p className="mb-3 px-1 font-mono text-[0.65rem] tracking-[0.18em] text-muted uppercase">{layer.label}</p>
            <ul className="grid gap-3 [grid-template-columns:repeat(auto-fit,minmax(9.5rem,1fr))]">
              {layer.nodes.map((node) => (
                <li
                  key={node.id}
                  className="group flex min-w-0 items-start gap-3 rounded-xl border border-line bg-surface p-3 shadow-card transition-[border-color,transform] duration-300 hover:-translate-y-0.5 hover:border-accent/50"
                >
                  <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-accent-soft text-accent">
                    <Icon name={node.icon} className="size-4" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-sm font-medium text-ink">{node.label}</span>
                    {node.tech ? <span className="block font-mono text-[0.7rem] text-accent">{node.tech}</span> : null}
                    {node.note ? <span className="mt-1 block text-xs leading-snug text-muted">{node.note}</span> : null}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </li>
      ))}
    </ol>
  );
}
