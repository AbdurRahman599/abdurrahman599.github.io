import { cn } from "@/lib/utils";

/** AR monogram: two mono glyphs in a hairline frame with an accent corner tick. */
export function Monogram({ className }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "relative inline-flex size-9 items-center justify-center rounded-md border border-line bg-surface font-mono text-[13px] font-semibold tracking-tight text-fg",
        className,
      )}
    >
      AR
      <span className="absolute -right-px -top-px size-2 rounded-tr-md border-r-2 border-t-2 border-accent" />
    </span>
  );
}
