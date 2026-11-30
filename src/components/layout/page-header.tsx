import { ChevronRight } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { breadcrumbJsonLd } from "@/lib/structured-data";
import { Container } from "../ui/container";
import { JsonLd } from "../ui/json-ld";

export interface Crumb {
  name: string;
  path: string;
}

export function PageHeader({
  eyebrow,
  title,
  description,
  crumbs,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  crumbs: Crumb[];
  children?: ReactNode;
}) {
  const trail = [{ name: "Home", path: "/" }, ...crumbs];
  return (
    <header className="relative overflow-hidden border-b border-line">
      <JsonLd data={breadcrumbJsonLd(trail)} />
      <div aria-hidden="true" className="bg-grid mask-fade-b pointer-events-none absolute inset-0" />
      <Container className="relative pb-12 pt-10 sm:pb-16 sm:pt-14">
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-1 font-mono text-xs text-muted">
            {trail.map((crumb, i) => {
              const last = i === trail.length - 1;
              return (
                <li key={crumb.path} className="flex items-center gap-1">
                  {last ? (
                    <span aria-current="page" className="text-fg">
                      {crumb.name}
                    </span>
                  ) : (
                    <>
                      <Link href={crumb.path} className="inline-flex min-h-8 items-center hover:text-fg">
                        {crumb.name}
                      </Link>
                      <ChevronRight aria-hidden="true" className="size-3" />
                    </>
                  )}
                </li>
              );
            })}
          </ol>
        </nav>
        <p className="enter mt-8 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.16em] text-muted" style={{ ["--i" as string]: 0 }}>
          <span aria-hidden="true" className="h-px w-8 bg-accent" />
          {eyebrow}
        </p>
        <h1
          className="enter mt-4 max-w-4xl text-balance text-[clamp(2.25rem,1.5rem+3vw,4rem)] font-semibold leading-[1.05] tracking-[-0.03em] text-fg"
          style={{ ["--i" as string]: 1 }}
        >
          {title}
        </h1>
        {description ? (
          <div className="enter mt-5 max-w-3xl text-pretty text-lg leading-relaxed text-muted" style={{ ["--i" as string]: 2 }}>
            {description}
          </div>
        ) : null}
        {children ? (
          <div className="enter mt-8" style={{ ["--i" as string]: 3 }}>
            {children}
          </div>
        ) : null}
      </Container>
    </header>
  );
}
