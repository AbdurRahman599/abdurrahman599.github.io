import { Activity, Boxes, BrainCircuit } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Container } from "../ui/container";
import { SectionHeading } from "../ui/section-heading";

interface Area {
  icon: LucideIcon;
  label: string;
  title: string;
  body: string;
  points: string[];
}

const areas: Area[] = [
  {
    icon: Boxes,
    label: "01",
    title: "Software engineering",
    body: "A production Laravel 11 / Vue 3 CRM used by 867+ staff across 17 branches. I own subsystems end to end, from schema to UI.",
    points: ["~450 API endpoints", "Reverb WebSockets · 24 events", "Redis queues · 25 scheduled commands", "Led the admin security audit"],
  },
  {
    icon: BrainCircuit,
    label: "02",
    title: "LLM systems",
    body: "LLM features that are safe to put in front of staff: constrained outputs, explicit confidence, and hard limits on cost and hallucination.",
    points: [
      "Multi-model fallback (Gemini → GPT-4o → GPT-4o-mini)",
      "Temperature-0 structured JSON outputs",
      "Grounding guards · rate and cost caps",
      "Agentic development with Claude Code, Codex, Copilot agents",
    ],
  },
  {
    icon: Activity,
    label: "03",
    title: "Medical imaging AI research",
    body: "When should a chest radiograph model answer, and when should it refer? I work on statistical guarantees for that decision.",
    points: ["Risk control (Learn-then-Test)", "Conformal prediction", "Selective prediction & deferral", "Evaluated across 3 chest X-ray datasets"],
  },
];

const leadership = [
  "Owned subsystems end to end",
  "Led the admin security audit",
  "Most pull requests opened on the team (91)",
  "Second-largest contributor (820+ commits)",
  "Former undergraduate teaching assistant",
];

export function Expertise() {
  return (
    <section aria-labelledby="expertise-title" className="py-20 sm:py-28">
      <Container>
        <SectionHeading
          id="expertise-title"
          index="01"
          eyebrow="What I do"
          title="Three disciplines, one standard: know when the system is allowed to be confident."
        />

        <ul className="mt-14 grid grid-cols-1 gap-4 md:grid-cols-3">
          {areas.map((area) => {
            const Icon = area.icon;
            return (
              <li
                key={area.title}
                className="reveal group relative flex flex-col rounded-2xl border border-line bg-surface p-6 transition-[border-color,transform] duration-300 hover:-translate-y-0.5 hover:border-accent/50 sm:p-7"
              >
                <div className="flex items-center justify-between">
                  <span className="inline-flex size-10 items-center justify-center rounded-lg border border-line bg-bg-2 text-accent">
                    <Icon aria-hidden="true" className="size-5" />
                  </span>
                  <span className="font-mono text-xs text-muted">{area.label}</span>
                </div>
                <h3 className="mt-6 text-xl font-semibold tracking-tight text-fg">{area.title}</h3>
                <p className="mt-3 text-pretty text-[15px] leading-relaxed text-muted">{area.body}</p>
                <ul className="mt-6 space-y-2 border-t border-line pt-5">
                  {area.points.map((point) => (
                    <li key={point} className="flex gap-2.5 font-mono text-xs leading-5 text-muted">
                      <span aria-hidden="true" className="mt-2 h-px w-3 shrink-0 bg-accent" />
                      {point}
                    </li>
                  ))}
                </ul>
              </li>
            );
          })}
        </ul>

        <div className="reveal mt-4 flex flex-col gap-4 rounded-2xl border border-dashed border-line px-6 py-5 lg:flex-row lg:items-center lg:gap-8">
          <p className="shrink-0 font-mono text-xs uppercase tracking-[0.16em] text-muted">Professional &amp; leadership</p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-fg">
            {leadership.map((item) => (
              <li key={item} className="flex items-center gap-2">
                <span aria-hidden="true" className="size-1 rounded-full bg-accent" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
