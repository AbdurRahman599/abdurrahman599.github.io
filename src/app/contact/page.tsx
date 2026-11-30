import { ArrowUpRight, Download, Mail, MapPin } from "lucide-react";
import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/page-header";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { SmartLink } from "@/components/ui/smart-link";
import { SocialIcon } from "@/components/ui/social-icon";
import { profile } from "@/data/profile";
import { socialLinks } from "@/data/social-links";
import { buildMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildMetadata({
  title: "Contact",
  description:
    "Contact Abdur Rahman by email, LinkedIn, GitHub or ORCID about funded MS/PhD positions in trustworthy medical AI, research collaborations or engineering roles.",
  path: "/contact/",
});

const topics = [
  {
    title: "Graduate positions",
    body: "Funded MS or PhD positions in trustworthy medical AI: risk control, conformal and selective prediction, human–AI deferral, evaluation across datasets.",
  },
  {
    title: "Research collaboration",
    body: "Reliability and evaluation of medical-imaging AI, especially chest radiographs, with MIMIC, CheXpert Plus and NIH ChestX-ray14 experience.",
  },
  {
    title: "Engineering roles",
    body: "Full-stack (Laravel, Vue) and LLM application work where correctness, security and cost limits matter.",
  },
];

export default function ContactPage() {
  const profiles = socialLinks.filter((l) => l.icon !== "mail");
  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="The fastest way to reach me is email."
        description={<p>{profile.availability}</p>}
        crumbs={[{ name: "Contact", path: "/contact/" }]}
      />

      <Container className="py-14 sm:py-20">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <section aria-labelledby="email-title" className="lg:col-span-7">
            <div className="relative overflow-hidden rounded-3xl border border-line bg-surface p-6 sm:p-10">
              <div aria-hidden="true" className="bg-grid mask-fade-b pointer-events-none absolute inset-0 opacity-60" />
              <div className="relative">
                <h2 id="email-title" className="font-mono text-xs uppercase tracking-[0.16em] text-muted">
                  Email
                </h2>
                <a
                  href={`mailto:${profile.email}`}
                  className="mt-4 block break-all text-[clamp(1.35rem,0.9rem+2vw,2.25rem)] font-semibold tracking-tight text-fg underline decoration-line decoration-1 underline-offset-8 transition-colors hover:decoration-accent"
                >
                  {profile.email}
                </a>
                <p className="mt-5 max-w-lg text-[15px] leading-relaxed text-muted">
                  Opens your mail app. There is no contact form on this site, so nothing you send is stored here.
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <ButtonLink href={`mailto:${profile.email}?subject=${encodeURIComponent("Hello from your portfolio")}`}>
                    <Mail aria-hidden="true" className="size-4" />
                    Write an email
                  </ButtonLink>
                  <ButtonLink href={profile.documents.academicCv} variant="secondary">
                    <Download aria-hidden="true" className="size-4" />
                    Academic CV <span className="sr-only">(PDF)</span>
                  </ButtonLink>
                  <ButtonLink href={profile.documents.resume} variant="secondary">
                    <Download aria-hidden="true" className="size-4" />
                    Resume <span className="sr-only">(PDF)</span>
                  </ButtonLink>
                </div>
                <p className="mt-8 inline-flex items-center gap-2 font-mono text-xs text-muted">
                  <MapPin aria-hidden="true" className="size-3.5" />
                  {profile.location} · UTC+6
                </p>
              </div>
            </div>
          </section>

          <section aria-labelledby="profiles-title" className="lg:col-span-5">
            <h2 id="profiles-title" className="font-mono text-xs uppercase tracking-[0.16em] text-muted">
              Profiles
            </h2>
            <ul className="mt-4 divide-y divide-line rounded-2xl border border-line bg-surface">
              {profiles.map((link) => (
                <li key={link.label}>
                  <SmartLink href={link.href} className="group flex min-h-16 items-center gap-4 px-5 py-3 transition-colors hover:bg-bg-2/60">
                    <span className="inline-flex size-10 items-center justify-center rounded-lg border border-line bg-bg-2 text-fg">
                      <SocialIcon icon={link.icon} className="size-[18px]" />
                    </span>
                    <span className="flex-1">
                      <span className="block text-sm font-medium text-fg">{link.label}</span>
                      <span className="block font-mono text-xs text-muted">{link.handle}</span>
                    </span>
                    <ArrowUpRight aria-hidden="true" className="size-4 text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" />
                  </SmartLink>
                </li>
              ))}
            </ul>
          </section>
        </div>

        <section aria-labelledby="topics-title" className="mt-16">
          <h2 id="topics-title" className="font-mono text-xs uppercase tracking-[0.16em] text-muted">
            Good reasons to write
          </h2>
          <ul className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
            {topics.map((t, i) => (
              <li key={t.title} className="rounded-2xl border border-line p-6">
                <p className="font-mono text-xs text-accent">{String(i + 1).padStart(2, "0")}</p>
                <h3 className="mt-3 text-lg font-semibold tracking-tight text-fg">{t.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-muted">{t.body}</p>
              </li>
            ))}
          </ul>
        </section>
      </Container>
    </>
  );
}
