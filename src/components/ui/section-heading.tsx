import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function SectionHeading({
  index,
  eyebrow,
  title,
  description,
  action,
  id,
  className,
  as: Tag = "h2",
}: {
  index?: string;
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  action?: ReactNode;
  id?: string;
  className?: string;
  as?: "h1" | "h2";
}) {
  return (
    <div className={cn("grid gap-6 md:grid-cols-12 md:items-end", className)}>
      <div className="md:col-span-8">
        <p className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.16em] text-muted">
          {index ? <span className="text-accent">{index}</span> : null}
          <span aria-hidden="true" className="h-px w-8 bg-line" />
          <span>{eyebrow}</span>
        </p>
        <Tag
          id={id}
          className={cn(
            "mt-4 text-balance font-semibold tracking-tight text-fg",
            Tag === "h1" ? "text-4xl sm:text-5xl lg:text-6xl" : "text-3xl sm:text-4xl",
          )}
        >
          {title}
        </Tag>
        {description ? (
          <p className="mt-4 max-w-2xl text-pretty text-base leading-relaxed text-muted sm:text-lg">{description}</p>
        ) : null}
      </div>
      {action ? <div className="md:col-span-4 md:justify-self-end">{action}</div> : null}
    </div>
  );
}
