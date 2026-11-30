import { cn } from "@/lib/utils";
import type { Diagram } from "@/types/content";

/**
 * Data-driven architecture / method diagram drawn in HTML + inline SVG
 * connectors. Stages read left → right on wide screens and top → bottom on
 * phones. All labels are real text, so the diagram is accessible and themable.
 */
export function ArchitectureDiagram({ diagram, label, className }: { diagram: Diagram; label: string; className?: string }) {
  const count = diagram.stages.length;
  return (
    <figure className={cn("overflow-hidden rounded-2xl border border-line bg-bg-2/60", className)} aria-label={label}>
      <div className="bg-grid-fine p-4 sm:p-6">
        <ol className="flex flex-col lg:flex-row lg:items-stretch">
          {diagram.stages.map((stage, i) => (
            <li key={stage.title} className="flex min-w-0 flex-col items-stretch lg:flex-1 lg:flex-row">
              <div className="min-w-0 flex-1 rounded-xl border border-line bg-surface/90 p-3 backdrop-blur-sm">
                <p className="flex items-baseline gap-2 font-mono text-[10px] uppercase leading-4 tracking-[0.14em] text-muted">
                  <span aria-hidden="true" className="text-accent">{String(i + 1).padStart(2, "0")}</span>
                  <span>{stage.title}</span>
                </p>
                <ul className="mt-3 space-y-2">
                  {stage.nodes.map((node) => (
                    <li
                      key={node.label}
                      className={cn(
                        "rounded-lg border px-3 py-2",
                        node.emphasis ? "border-accent/60 bg-accent-soft" : "border-line bg-bg-2/70",
                      )}
                    >
                      <p className="text-sm font-medium leading-snug text-fg">{node.label}</p>
                      {node.detail ? <p className="mt-0.5 font-mono text-[11px] leading-4 text-muted">{node.detail}</p> : null}
                    </li>
                  ))}
                </ul>
              </div>
              {i < count - 1 ? <Connector /> : null}
            </li>
          ))}
        </ol>
      </div>
      <figcaption className="border-t border-line px-4 py-3 text-sm leading-relaxed text-muted sm:px-6">{diagram.caption}</figcaption>
    </figure>
  );
}

function Connector() {
  return (
    <span aria-hidden="true" className="flex shrink-0 items-center justify-center py-1 text-accent lg:px-1.5 lg:py-0">
      {/* Down arrow on small screens, right arrow on large */}
      <svg viewBox="0 0 12 24" className="h-6 w-3 lg:hidden">
        <path d="M6 0 V20 M2 16 L6 21 L10 16" fill="none" stroke="currentColor" strokeWidth="1.25" />
      </svg>
      <svg viewBox="0 0 24 12" className="hidden h-3 w-6 lg:block">
        <path d="M0 6 H20 M16 2 L21 6 L16 10" fill="none" stroke="currentColor" strokeWidth="1.25" />
      </svg>
    </span>
  );
}
