import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { SmartLink } from "./smart-link";

type Variant = "primary" | "secondary" | "ghost";

const base =
  "group inline-flex min-h-11 items-center justify-center gap-2 rounded-lg px-4 text-sm font-medium transition-[background-color,border-color,color,transform] duration-200 active:translate-y-px";

const variants: Record<Variant, string> = {
  primary: "bg-btn text-white hover:bg-btn-hover",
  secondary: "border border-line bg-surface text-fg hover:border-accent/60",
  ghost: "text-muted hover:text-fg",
};

export function ButtonLink({
  href,
  children,
  variant = "primary",
  className,
}: {
  href: string;
  children: ReactNode;
  variant?: Variant;
  className?: string;
}) {
  return (
    <SmartLink href={href} className={cn(base, variants[variant], className)}>
      {children}
    </SmartLink>
  );
}
