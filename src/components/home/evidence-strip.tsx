import { profile } from "@/data/profile";
import { Container } from "../ui/container";

/** Static evidence figures with their context. Deliberately not animated counters. */
export function EvidenceStrip() {
  return (
    <section aria-label="At a glance" className="border-b border-line bg-bg-2/40">
      <Container>
        <dl className="grid grid-cols-1 divide-y divide-line sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4">
          {profile.evidence.map((item, i) => (
            <div
              key={item.value + item.label}
              className={
                "flex flex-col gap-2 py-6 sm:px-6 sm:py-8 " +
                (i % 2 === 1 ? "sm:border-l sm:border-line " : "") +
                (i >= 2 ? "sm:border-t sm:border-line lg:border-t-0 " : "") +
                (i > 0 ? "lg:border-l lg:border-line " : "sm:pl-0 lg:pl-0")
              }
            >
              <dt className="order-2 text-sm leading-snug text-muted">{item.label}</dt>
              <dd className="order-1 font-mono text-3xl font-medium tracking-tight text-fg">{item.value}</dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}
