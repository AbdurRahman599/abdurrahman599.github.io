import { GraduationCap } from "lucide-react";
import type { Metadata } from "next";
import { ContactCTA } from "@/components/contact/contact-cta";
import { ExperienceTimeline } from "@/components/experience/experience-timeline";
import { PageHeader } from "@/components/layout/page-header";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { experience } from "@/data/experience";
import { profile } from "@/data/profile";
import { getPublications } from "@/lib/content";
import { buildMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildMetadata({
  title: "Experience",
  description:
    "Abdur Rahman's experience: Software Engineer at Shabuj Global Education (Dec 2024 – present), Researcher at the AI-HSEAS Lab (ResearchBuddyAI), undergraduate researcher and teaching assistant at IIUC.",
  path: "/experience/",
});

export default function ExperiencePage() {
  const pubs = getPublications().map(({ id, slug, shortTitle }) => ({ id, slug, shortTitle }));
  return (
    <>
      <PageHeader
        eyebrow="Experience"
        title="Production engineering, research and teaching."
        description="Verified roles and dates. Figures for the CRM are production volumes supplied by the company and repository statistics."
        crumbs={[{ name: "Experience", path: "/experience/" }]}
      >
        <div className="flex flex-wrap gap-3">
          <ButtonLink href={profile.documents.resume}>
            Resume <span className="sr-only">(PDF)</span>
          </ButtonLink>
          <ButtonLink href={profile.documents.academicCv} variant="secondary">
            Academic CV <span className="sr-only">(PDF)</span>
          </ButtonLink>
        </div>
      </PageHeader>

      <Container className="py-14 sm:py-20">
        <ExperienceTimeline roles={experience} publications={pubs} />

        <section aria-labelledby="education-title" className="mt-20 rounded-2xl border border-line bg-surface p-6 sm:p-8">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:gap-8">
            <div className="md:col-span-3">
              <span className="inline-flex size-10 items-center justify-center rounded-lg border border-line bg-bg-2 text-accent">
                <GraduationCap aria-hidden="true" className="size-5" />
              </span>
              <p className="mt-4 font-mono text-xs text-fg">{profile.education.period}</p>
            </div>
            <div className="md:col-span-9">
              <h2 id="education-title" className="text-xl font-semibold tracking-tight text-fg">
                {profile.education.degree}
              </h2>
              <p className="mt-1 text-[15px] text-fg/80">
                {profile.education.institution} · {profile.education.result}
              </p>
              <ul className="mt-4 space-y-2">
                {profile.education.notes.map((n) => (
                  <li key={n} className="flex gap-3 text-[15px] leading-relaxed text-muted">
                    <span aria-hidden="true" className="mt-[11px] h-px w-3 shrink-0 bg-accent" />
                    {n}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      </Container>
      <ContactCTA />
    </>
  );
}
