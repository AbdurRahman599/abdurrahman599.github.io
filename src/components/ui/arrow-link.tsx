import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { SmartLink } from "./smart-link";

export function ArrowLink({ href, children, className }: { href: string; children: ReactNode; className?: string }) {
  return (
    <SmartLink
      href={href}
      className={cn("group inline-flex min-h-11 items-center gap-1.5 text-sm font-medium text-accent hover:text-fg", className)}
    >
      {children}
      <ArrowRight aria-hidden="true" className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
    </SmartLink>
  );
}
