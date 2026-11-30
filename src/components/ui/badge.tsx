import type { ReactNode } from "react";
import type { PublicationStatus } from "@/types/content";
import { cn } from "@/lib/utils";

export function TechBadge({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-md border border-line bg-bg-2 px-2 py-0.5 font-mono text-[11px] leading-5 tracking-tight text-muted",
        className,
      )}
    >
      {children}
    </span>
  );
}

const statusStyles: Record<PublicationStatus, string> = {
  Published: "border-ok/30 bg-ok-soft text-ok",
  Submitted: "border-warn/30 bg-warn-soft text-warn",
  Ongoing: "border-accent/30 bg-accent-soft text-accent",
};

export function StatusBadge({ status, label, className }: { status: PublicationStatus; label?: string; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-medium leading-5",
        statusStyles[status],
        className,
      )}
    >
      <span aria-hidden="true" className="size-1.5 shrink-0 rounded-full bg-current" />
      {label ?? status}
    </span>
  );
}

export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return <p className={cn("font-mono text-xs uppercase tracking-[0.16em] text-muted", className)}>{children}</p>;
}
