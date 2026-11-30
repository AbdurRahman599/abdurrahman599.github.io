import { ArrowUpRight, Lock } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import type { Project } from "@/types/content";
import { TechBadge } from "../ui/badge";
import { ProjectCover } from "./project-cover";

export function ProjectCard({ project, className, headingLevel = "h3" }: { project: Project; className?: string; headingLevel?: "h2" | "h3" }) {
  const Heading = headingLevel;
  const href = `/projects/${project.slug}/`;
  const publicLink = project.links.find((l) => l.kind === "github" || l.kind === "live");

  return (
    <article
      className={cn(
        "group relative flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-surface transition-[border-color,transform,box-shadow] duration-300 hover:-translate-y-0.5 hover:border-accent/50 hover:shadow-card",
        className,
      )}
    >
      <ProjectCover project={project} />
      <div className="flex flex-1 flex-col p-6">
        <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 font-mono text-xs text-muted">
          <span>{project.period}</span>
          <span>{project.role}</span>
        </div>
        <Heading className="mt-3 text-xl font-semibold tracking-tight text-fg">
          {/* Stretched link: the whole card is clickable, one tab stop. */}
          <Link href={href} className="after:absolute after:inset-0 after:content-['']">
            {project.title}
          </Link>
        </Heading>
        <p className="mt-3 flex-1 text-pretty text-[15px] leading-relaxed text-muted">{project.tagline}</p>
        <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Technologies">
          {project.stack.slice(0, 5).map((tech) => (
            <li key={tech}>
              <TechBadge>{tech}</TechBadge>
            </li>
          ))}
          {project.stack.length > 5 ? (
            <li>
              <TechBadge>+{project.stack.length - 5}</TechBadge>
            </li>
          ) : null}
        </ul>
        <div className="mt-6 flex items-center justify-between border-t border-line pt-4 text-sm">
          <span className="inline-flex items-center gap-1.5 font-medium text-accent">
            Read case study
            <ArrowUpRight aria-hidden="true" className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </span>
          <span className="inline-flex items-center gap-1.5 font-mono text-xs text-muted">
            {publicLink ? (
              publicLink.kind === "github" ? "Public code" : "Production app"
            ) : (
              <>
                <Lock aria-hidden="true" className="size-3" /> Private code
              </>
            )}
          </span>
        </div>
      </div>
    </article>
  );
}
