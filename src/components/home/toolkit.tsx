import { skillGroups } from "@/data/skills";
import { TechBadge } from "../ui/badge";
import { Container } from "../ui/container";
import { SectionHeading } from "../ui/section-heading";

export function Toolkit({ index = "05", withHeading = true }: { index?: string; withHeading?: boolean }) {
  return (
    <section aria-labelledby={withHeading ? "toolkit-title" : undefined} aria-label={withHeading ? undefined : "Skills"} className={withHeading ? "border-t border-line bg-bg-2/40 py-20 sm:py-28" : ""}>
      <Container className={withHeading ? "" : "px-0 sm:px-0 lg:px-0"}>
        {withHeading ? (
          <SectionHeading
            id="toolkit-title"
            index={index}
            eyebrow="Toolkit"
            title="Tools I use, grouped by job."
            description="Listed, not rated: proficiency bars say little. The case studies show how each tool was used."
          />
        ) : null}
        <dl className={withHeading ? "mt-14 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3" : "grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2"}>
          {skillGroups.map((group) => (
            <div key={group.title} className={withHeading ? "bg-surface p-6 sm:last:col-span-2 lg:last:col-span-3" : "bg-surface p-6 sm:last:col-span-2"}>
              <dt className="font-mono text-xs uppercase tracking-[0.16em] text-accent">{group.title}</dt>
              <dd className="mt-4">
                <ul className="flex flex-wrap gap-1.5">
                  {group.items.map((item) => (
                    <li key={item}>
                      <TechBadge className="text-fg/85">{item}</TechBadge>
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}
