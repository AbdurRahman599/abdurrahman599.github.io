import { ArrowRight, Mail } from "lucide-react";
import { profile } from "@/data/profile";
import { ButtonLink } from "../ui/button-link";
import { Container } from "../ui/container";

export function ContactCTA({ index }: { index?: string }) {
  return (
    <section aria-labelledby="cta-title" className="border-t border-line py-20 sm:py-28">
      <Container>
        <div className="relative overflow-hidden rounded-3xl border border-line bg-surface px-6 py-12 sm:px-12 sm:py-16">
          <div aria-hidden="true" className="bg-grid mask-fade-b pointer-events-none absolute inset-0 opacity-70" />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 size-80 rounded-full blur-3xl"
            style={{ background: "radial-gradient(closest-side, var(--glow), transparent)" }}
          />
          <div className="relative grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <p className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.16em] text-muted">
                {index ? <span className="text-accent">{index}</span> : null}
                <span aria-hidden="true" className="h-px w-8 bg-line" />
                <span>Work together</span>
              </p>
              <h2 id="cta-title" className="mt-4 text-balance text-3xl font-semibold tracking-tight text-fg sm:text-4xl lg:text-5xl">
                Supervising trustworthy medical AI, or hiring for reliable systems?
              </h2>
              <ul className="mt-6 flex flex-wrap gap-2">
                {profile.openTo.map((item) => (
                  <li key={item} className="rounded-full border border-line bg-bg-2 px-3 py-1 text-sm text-muted">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row lg:col-span-4 lg:flex-col lg:items-stretch">
              <ButtonLink href={`mailto:${profile.email}`}>
                <Mail aria-hidden="true" className="size-4" />
                Email me
              </ButtonLink>
              <ButtonLink href="/contact/" variant="secondary">
                All contact options
                <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-0.5" />
              </ButtonLink>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
