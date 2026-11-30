"use client";

import { Search } from "lucide-react";
import { AnimatePresence, LazyMotion, domAnimation, m } from "motion/react";
import { useId, useMemo, useState } from "react";
import { cn } from "@/lib/utils";
import { filterProjects, type ProjectFilter as Filter } from "@/lib/filters";
import { PROJECT_CATEGORIES, type Project } from "@/types/content";
import { ProjectCard } from "./project-card";

export function ProjectGrid({ projects }: { projects: Project[] }) {
  const [category, setCategory] = useState<Filter>("All");
  const [query, setQuery] = useState("");
  const searchId = useId();
  const visible = useMemo(() => filterProjects(projects, category, query), [projects, category, query]);
  const filters: Filter[] = ["All", ...PROJECT_CATEGORIES];

  return (
    <div>
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div role="group" aria-label="Filter by category" className="flex flex-wrap gap-1.5">
          {filters.map((f) => {
            const count = f === "All" ? projects.length : projects.filter((p) => p.category === f).length;
            const active = category === f;
            return (
              <button
                key={f}
                type="button"
                aria-pressed={active}
                onClick={() => setCategory(f)}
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
        <div className="relative md:w-80">
          <label htmlFor={searchId} className="sr-only">
            Search projects by name or technology
          </label>
          <Search aria-hidden="true" className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted" />
          <input
            id={searchId}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search: Laravel, PyTorch, LLM…"
            className="min-h-11 w-full rounded-lg border border-line bg-surface pl-9 pr-3 text-sm text-fg placeholder:text-muted focus:border-accent focus:outline-none"
          />
        </div>
      </div>

      <p className="sr-only" aria-live="polite">
        Showing {visible.length} of {projects.length} projects
      </p>

      <LazyMotion features={domAnimation}>
        <ul className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
          <AnimatePresence initial={false} mode="popLayout">
            {visible.map((project) => (
              <m.li
                key={project.slug}
                layout
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.2, ease: "easeOut" }}
              >
                <ProjectCard project={project} headingLevel="h2" />
              </m.li>
            ))}
          </AnimatePresence>
        </ul>
      </LazyMotion>

      {visible.length === 0 ? (
        <div className="mt-10 rounded-2xl border border-dashed border-line p-10 text-center">
          <p className="text-fg">No projects match “{query}”.</p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setCategory("All");
            }}
            className="mt-3 min-h-11 text-sm font-medium text-accent hover:text-fg"
          >
            Clear filters
          </button>
        </div>
      ) : null}
    </div>
  );
}
