import type { ReactNode } from "react";

/** A numbered long-form section used on case-study and research pages. */
export function DetailSection({ id, index, title, children }: { id: string; index: string; title: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="scroll-mt-24 border-t border-line py-10 first:border-t-0 first:pt-0">
      <p className="font-mono text-xs text-accent">{index}</p>
      <h2 id={`${id}-title`} className="mt-2 text-2xl font-semibold tracking-tight text-fg">
        {title}
      </h2>
      <div className="mt-5 text-[16px] leading-relaxed text-muted">{children}</div>
    </section>
  );
}

export function OnThisPage({ items }: { items: { id: string; title: string }[] }) {
  return (
    <nav aria-label="On this page" className="hidden lg:sticky lg:top-24 lg:block">
      <p className="font-mono text-xs uppercase tracking-[0.16em] text-muted">On this page</p>
      <ol className="mt-4 space-y-1 border-l border-line">
        {items.map((item, i) => (
          <li key={item.id}>
            <a
              href={`#${item.id}`}
              className="-ml-px flex min-h-8 items-center gap-2 border-l border-transparent pl-4 text-sm text-muted transition-colors hover:border-accent hover:text-fg"
            >
              <span className="font-mono text-[11px] text-muted/80">{String(i + 1).padStart(2, "0")}</span>
              {item.title}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-3">
      {items.map((item) => (
        <li key={item} className="flex gap-3">
          <span aria-hidden="true" className="mt-[11px] h-px w-3 shrink-0 bg-accent" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export function MetricGrid({ metrics, note }: { metrics: { value: string; label: string }[]; note?: string }) {
  if (metrics.length === 0) return null;
  return (
    <div>
      <dl className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
        {metrics.map((m) => (
          <div key={m.value + m.label} className="flex flex-col gap-2 bg-surface p-5">
            <dt className="order-2 text-sm leading-snug text-muted">{m.label}</dt>
            <dd className="order-1 font-mono text-2xl font-medium tracking-tight text-fg">{m.value}</dd>
          </div>
        ))}
      </dl>
      {note ? <p className="mt-3 text-xs leading-relaxed text-muted">{note}</p> : null}
    </div>
  );
}
