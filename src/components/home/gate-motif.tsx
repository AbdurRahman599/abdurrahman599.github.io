import { cn } from "@/lib/utils";

/**
 * Signature motif: cases flow into a certified risk gate, which releases a
 * finding or refers the case. A compact picture of the research question.
 */
export function GateMotif({ className }: { className?: string }) {
  const inputs = [22, 46, 70];
  return (
    <figure className={cn("rounded-xl border border-line bg-bg-2/60 px-4 py-3", className)}>
      <svg
        viewBox="0 0 400 92"
        role="img"
        aria-labelledby="gate-motif-title"
        className="h-auto w-full text-muted"
      >
        <title id="gate-motif-title">
          Diagram: cases pass through a risk gate that either releases the AI finding or refers the case to a radiologist.
        </title>
        {inputs.map((y) => (
          <g key={y}>
            <circle cx="14" cy={y} r="3.5" fill="currentColor" opacity="0.7" />
            <path
              d={`M20 ${y} C 90 ${y}, 120 46, 184 46`}
              fill="none"
              stroke="var(--border)"
              strokeWidth="1.25"
            />
          </g>
        ))}
        <path d="M20 46 L184 46" fill="none" stroke="var(--accent)" strokeWidth="1.25" strokeDasharray="4 8" className="flow-line" opacity="0.8" />

        {/* Gate */}
        <rect x="184" y="20" width="10" height="52" rx="2" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.25" />
        <text x="189" y="12" textAnchor="middle" className="fill-current font-mono" fontSize="9" letterSpacing="0.08em">
          RISK GATE
        </text>
        <text x="189" y="88" textAnchor="middle" className="fill-current font-mono" fontSize="9">
          R ≤ α w.p. 1−δ
        </text>

        {/* Outputs */}
        <path d="M194 40 C 240 40, 250 24, 296 24" fill="none" stroke="var(--accent)" strokeWidth="1.25" />
        <path d="M194 52 C 240 52, 250 68, 296 68" fill="none" stroke="var(--border)" strokeWidth="1.25" />
        <circle cx="300" cy="24" r="3.5" fill="var(--accent)" />
        <circle cx="300" cy="68" r="3.5" fill="none" stroke="currentColor" strokeWidth="1.25" />
        <text x="310" y="27" className="fill-current font-mono" fontSize="10">
          release
        </text>
        <text x="310" y="71" className="fill-current font-mono" fontSize="10">
          refer
        </text>
      </svg>
    </figure>
  );
}
