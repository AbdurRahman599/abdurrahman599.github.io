import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import type { Publication } from "@/types/content";
import { StatusBadge } from "../ui/badge";

export function AuthorList({ pub }: { pub: Publication }) {
  return (
    <>
      {pub.authors.map((a, i) => (
        <span key={a.name}>
          {i > 0 ? ", " : null}
          <span className={a.self ? "font-medium text-fg" : undefined}>{a.name}</span>
        </span>
      ))}
    </>
  );
}

export function ResearchCard({ pub, className, headingLevel = "h3" }: { pub: Publication; className?: string; headingLevel?: "h2" | "h3" }) {
  const Heading = headingLevel;
  return (
    <article
      className={cn(
        "group relative grid gap-5 rounded-2xl border border-line bg-surface p-6 transition-[border-color,transform] duration-300 hover:-translate-y-0.5 hover:border-accent/50 sm:p-7 md:grid-cols-12",
        className,
      )}
    >
      <div className="md:col-span-2">
        <span className="inline-flex h-10 min-w-12 items-center justify-center rounded-lg border border-line bg-bg-2 px-2 font-mono text-sm font-semibold text-accent">
          [{pub.id}]
        </span>
      </div>
      <div className="md:col-span-10">
        <div className="flex flex-wrap items-center gap-2">
          <StatusBadge status={pub.status} label={pub.statusLabel} />
        </div>
        <Heading className="mt-4 text-balance text-xl font-semibold leading-snug tracking-tight text-fg">
          <Link href={`/research/${pub.slug}/`} className="after:absolute after:inset-0 after:content-['']">
            {pub.title}
          </Link>
        </Heading>
        <p className="mt-2 text-sm text-muted">
          <AuthorList pub={pub} />
          <span className="text-muted"> · {pub.authors.find((a) => a.self)?.note}</span>
        </p>
        <p className="mt-4 text-pretty text-[15px] leading-relaxed text-muted">{pub.summary}</p>
        <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-accent">
          Question, method, results and limitations
          <ArrowUpRight aria-hidden="true" className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </span>
      </div>
    </article>
  );
}
