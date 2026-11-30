"use client";

import { ExternalLink } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { filterExperience, type ExperienceFilter } from "@/lib/filters";
import { cn, formatPeriod } from "@/lib/utils";
import type { ExperienceRole, Publication } from "@/types/content";
import { TechBadge } from "../ui/badge";

const FILTERS: ExperienceFilter[] = ["All", "Engineering", "Research", "Teaching"];

export function ExperienceTimeline({
  roles,
  publications,
}: {
  roles: ExperienceRole[];
  publications: Pick<Publication, "id" | "slug" | "shortTitle">[];
}) {
  const [filter, setFilter] = useState<ExperienceFilter>("All");
  const visible = filterExperience(roles, filter);

  return (
    <div>
      <div role="group" aria-label="Filter roles" className="flex flex-wrap gap-1.5">
        {FILTERS.map((f) => {
          const active = filter === f;
          const count = filterExperience(roles, f).length;
          return (
            <button
              key={f}
              type="button"
              aria-pressed={active}
              onClick={() => setFilter(f)}
              className={cn(
                "inline-flex min-h-10 items-center gap-2 rounded-full border px-4 text-sm transition-colors",
                active ? "border-accent bg-accent-soft text-fg" : "border-line text-muted hover:border-accent/50 hover:text-fg",
              )}
            >
              {f}
              <span className="font-mono text-xs text-muted">{count}</span>
            </button>
          );
        })}
      </div>
      <p className="sr-only" aria-live="polite">
        Showing {visible.length} of {roles.length} roles
      </p>

      <ol className="relative mt-12 border-l border-line pl-0">
        {visible.map((role) => {
          const pubs = publications.filter((p) => role.publicationIds.includes(p.id));
          return (
            <li key={role.id} className="relative grid gap-4 pb-12 pl-8 last:pb-0 md:grid-cols-12 md:gap-8 md:pl-10">
              <span
                aria-hidden="true"
                className={cn(
                  "absolute -left-[5px] top-1.5 size-[9px] rounded-full border-2 border-bg",
                  role.end === "Present" ? "bg-accent" : "bg-muted",
                )}
              />
              <div className="md:col-span-3">
                <p className="font-mono text-xs leading-6 text-fg">{formatPeriod(role.start, role.end)}</p>
                <p className="mt-1 font-mono text-xs text-muted">{role.location}</p>
                <p className="mt-3">
                  <span className="rounded-full border border-line px-2 py-0.5 font-mono text-[11px] text-muted">{role.category}</span>
                </p>
              </div>
              <div className="md:col-span-9">
                <h2 className="text-xl font-semibold tracking-tight text-fg">{role.title}</h2>
                <p className="mt-1 text-[15px] text-fg/80">{role.organization}</p>
                {role.organizationNote ? <p className="mt-0.5 text-sm text-muted">{role.organizationNote}</p> : null}
                <p className="mt-4 max-w-3xl text-pretty text-[15px] leading-relaxed text-muted">{role.summary}</p>
                {role.highlights.length > 0 ? (
                  <ul className="mt-5 max-w-3xl space-y-3">
                    {role.highlights.map((h) => (
                      <li key={h} className="flex gap-3 text-[15px] leading-relaxed text-muted">
                        <span aria-hidden="true" className="mt-[11px] h-px w-3 shrink-0 bg-accent" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                ) : null}
                {role.stack.length > 0 ? (
                  <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Technologies">
                    {role.stack.map((s) => (
                      <li key={s}>
                        <TechBadge>{s}</TechBadge>
                      </li>
                    ))}
                  </ul>
                ) : null}
                {role.links.length > 0 || pubs.length > 0 ? (
                  <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm">
                    {role.links.map((link) => (
                      <li key={link.href}>
                        <a
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-9 items-center gap-1.5 font-medium text-accent hover:text-fg"
                        >
                          <ExternalLink aria-hidden="true" className="size-3.5" />
                          {link.label}
                          {link.note ? <span className="font-mono text-xs font-normal text-muted">({link.note})</span> : null}
                          <span className="sr-only"> (opens in a new tab)</span>
                        </a>
                      </li>
                    ))}
                    {pubs.map((p) => (
                      <li key={p.id}>
                        <Link href={`/research/${p.slug}/`} className="inline-flex min-h-9 items-center gap-1.5 font-medium text-accent hover:text-fg">
                          [{p.id}] {p.shortTitle}
                        </Link>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
