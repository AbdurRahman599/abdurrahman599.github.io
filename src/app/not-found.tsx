import type { Metadata } from "next";
import Link from "next/link";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { mainNav } from "@/data/navigation";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <section className="relative overflow-hidden">
      <div aria-hidden="true" className="bg-grid mask-fade-b pointer-events-none absolute inset-0" />
      <Container className="relative flex min-h-[70vh] flex-col justify-center py-24">
        <p className="font-mono text-sm text-accent">404 · referred</p>
        <h1 className="mt-4 max-w-3xl text-balance text-[clamp(2.25rem,1.5rem+3vw,4rem)] font-semibold leading-[1.05] tracking-[-0.03em] text-fg">
          This page is outside the confidence set.
        </h1>
        <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted">
          The address does not match any page on this site. It may have moved when the site was rebuilt.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <ButtonLink href="/">Back to home</ButtonLink>
          <ButtonLink href="/projects/" variant="secondary">
            See projects
          </ButtonLink>
        </div>
        <nav aria-label="Site pages" className="mt-12">
          <ul className="flex flex-wrap gap-x-6 gap-y-2 font-mono text-sm">
            {mainNav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="inline-flex min-h-9 items-center text-muted hover:text-fg">
                  {item.href}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </Container>
    </section>
  );
}
