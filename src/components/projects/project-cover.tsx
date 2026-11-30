import { cn } from "@/lib/utils";
import type { Project } from "@/types/content";

/**
 * Card "thumbnail": a miniature architecture sketch drawn from the project's
 * cover chain. Used instead of screenshots (none exist for private systems).
 */
export function ProjectCover({ project, className }: { project: Project; className?: string }) {
  const chain = project.cover;
  return (
    <div
      aria-hidden="true"
      className={cn(
        "bg-grid-fine relative flex min-h-44 flex-col justify-between overflow-hidden border-b border-line bg-bg-2/70 p-5",
        className,
      )}
    >
      <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
        <span>fig. {String(project.order).padStart(2, "0")}</span>
        <span>{project.category}</span>
      </div>
      <ol className="mt-6 flex flex-wrap items-center gap-y-2">
        {chain.map((label, i) => (
          <li key={label} className="flex items-center">
            <span
              className={cn(
                "rounded-md border px-2.5 py-1.5 font-mono text-[11px] leading-none",
                i === chain.length - 1 || i === Math.floor(chain.length / 2)
                  ? "border-accent/50 bg-accent-soft text-fg"
                  : "border-line bg-surface text-muted",
              )}
            >
              {label}
            </span>
            {i < chain.length - 1 ? (
              <svg viewBox="0 0 28 8" className="mx-1 h-2 w-6 shrink-0 text-muted/70">
                <path d="M0 4 H24 M20 1 L24 4 L20 7" fill="none" stroke="currentColor" strokeWidth="1" />
              </svg>
            ) : null}
          </li>
        ))}
      </ol>
    </div>
  );
}
