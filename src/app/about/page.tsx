import { Award, Download, Globe2, GraduationCap, ShieldCheck } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ContactCTA } from "@/components/contact/contact-cta";
import { Toolkit } from "@/components/home/toolkit";
import { PageHeader } from "@/components/layout/page-header";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { JsonLd } from "@/components/ui/json-ld";
import { profile } from "@/data/profile";
import { buildMetadata } from "@/lib/metadata";
import { profilePageJsonLd } from "@/lib/structured-data";

export const metadata: Metadata = buildMetadata({
  title: "About",
  description:
    "About Abdur Rahman: software engineer at Shabuj Global Education and researcher in trustworthy, risk-aware AI for chest radiographs. B.Sc. CSE, IIUC (CGPA 3.584/4.00).",
  path: "/about/",
  type: "profile",
});

const principles = [
  {
    title: "Guarantees, not only averages",
    body: "In research I report a stated risk level together with the referral rate it costs, not only AUROC.",
    evidence: { label: "[J1]", href: "/research/referral-workload-missed-finding-risk/" },
  },
  {
    title: "Model output is untrusted input",
    body: "LLM features I build use fixed label sets, explicit confidence, escalation to a stronger model and grounding checks before anything reaches a user.",
    evidence: { label: "CRM case study", href: "/projects/channel-partner-panel-crm/" },
  },
  {
    title: "Own it end to end",
    body: "From schema and API to UI, tests and the deploy pipeline. I wrote the CRM team's first GitHub Actions deploy workflows.",
    evidence: { label: "Experience", href: "/experience/" },
  },
  {
    title: "Report what did not work",
    body: "RAVE's three-way policy performed about the same as a binary answer/defer gate, so I report that instead of claiming a workload saving.",
    evidence: { label: "[J2]", href: "/research/rave-risk-aware-view-evaluation/" },
  },
];

export default function AboutPage() {
  return (
    <>
      <JsonLd data={profilePageJsonLd()} />
      <PageHeader
        eyebrow="About"
        title="I build software that has to be right, and study AI that knows when it might be wrong."
        crumbs={[{ name: "About", path: "/about/" }]}
      />

      <Container className="py-14 sm:py-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <aside className="lg:col-span-4">
            <div className="lg:sticky lg:top-24">
              <div className="overflow-hidden rounded-2xl border border-line bg-surface p-2">
                <Image
                  src={profile.photo.src}
                  alt={profile.photo.alt}
                  width={profile.photo.width}
                  height={profile.photo.height}
                  sizes="(min-width: 1024px) 360px, 90vw"
                  className="aspect-square w-full rounded-xl object-cover"
                />
              </div>
              <dl className="mt-6 divide-y divide-line rounded-2xl border border-line bg-surface px-5 text-sm">
                <div className="flex justify-between gap-4 py-3">
                  <dt className="text-muted">Based in</dt>
                  <dd className="text-right text-fg">{profile.location}</dd>
                </div>
                <div className="flex justify-between gap-4 py-3">
                  <dt className="text-muted">Role</dt>
                  <dd className="text-right text-fg">Software Engineer</dd>
                </div>
                <div className="flex justify-between gap-4 py-3">
                  <dt className="text-muted">Research</dt>
                  <dd className="text-right text-fg">AI-HSEAS Lab</dd>
                </div>
                <div className="flex justify-between gap-4 py-3">
                  <dt className="text-muted">ORCID</dt>
                  <dd className="text-right font-mono text-xs leading-5 text-fg">{profile.orcid}</dd>
                </div>
              </dl>
              <div className="mt-6 flex flex-wrap gap-3">
                <ButtonLink href={profile.documents.academicCv}>
                  <Download aria-hidden="true" className="size-4" />
                  Academic CV <span className="sr-only">(PDF)</span>
                </ButtonLink>
                <ButtonLink href={profile.documents.resume} variant="secondary">
                  Resume <span className="sr-only">(PDF)</span>
                </ButtonLink>
              </div>
            </div>
          </aside>

          <div className="min-w-0 lg:col-span-8">
            <section aria-labelledby="bio-title">
              <h2 id="bio-title" className="font-mono text-xs uppercase tracking-[0.16em] text-accent">
                Biography
              </h2>
              <div className="prose-body mt-6 max-w-3xl text-pretty text-lg leading-relaxed text-fg/85">
                <p>
                  I&apos;m a software engineer at Shabuj Global Education (London, UK), working hybrid from the Chattogram office since
                  December 2024. I&apos;m a core engineer on the Channel Partner Panel, the student-recruitment CRM that 867+ staff across 17
                  branches use to manage 44,600+ leads. I own several of its subsystems end to end, including the LLM document pipeline,
                  the action-alert engine and lead de-duplication, and I led the admin-panel security audit.
                </p>
                <p>
                  My research asks a narrow question with practical consequences: when should a medical-imaging model answer on its own,
                  and when should it hand the case to a radiologist? In my sole-author study{" "}
                  <Link href="/research/referral-workload-missed-finding-risk/" className="text-accent underline-offset-4 hover:underline">
                    [J1]
                  </Link>
                  , submitted to the Journal of Medical Imaging, a Learn-then-Test risk gate met its missed-finding risk targets internally
                  and on two external datasets (one after local recalibration), while referring 29.9% of patients against 54–60% for the
                  baselines. With the AI-HSEAS Lab at ResearchBuddyAI I proposed and led{" "}
                  <Link href="/research/rave-risk-aware-view-evaluation/" className="text-accent underline-offset-4 hover:underline">
                    RAVE [J2]
                  </Link>
                  , which decides whether to answer from the frontal view, ask for the lateral view, or defer.
                </p>
                <p>
                  I came to this through explainable AI: my B.Sc. thesis at IIUC on semi-supervised, explainable stress detection in
                  social media text became a first-author Springer paper{" "}
                  <Link href="/research/semi-supervised-ensemble-explainable-stress-detection/" className="text-accent underline-offset-4 hover:underline">
                    [C1]
                  </Link>
                  . Before that I was an undergraduate teaching assistant in the CSE department.
                </p>
                <p>{profile.availability}</p>
              </div>
            </section>

            <section aria-labelledby="principles-title" className="mt-16">
              <h2 id="principles-title" className="font-mono text-xs uppercase tracking-[0.16em] text-accent">
                How I work
              </h2>
              <ul className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {principles.map((p) => (
                  <li key={p.title} className="flex flex-col rounded-2xl border border-line bg-surface p-6">
                    <h3 className="text-lg font-semibold tracking-tight text-fg">{p.title}</h3>
                    <p className="mt-2 flex-1 text-[15px] leading-relaxed text-muted">{p.body}</p>
                    <Link href={p.evidence.href} className="mt-4 inline-flex min-h-9 items-center font-mono text-xs text-accent hover:text-fg">
                      Evidence: {p.evidence.label} →
                    </Link>
                  </li>
                ))}
              </ul>
            </section>

            <section aria-labelledby="education-title" className="mt-16">
              <h2 id="education-title" className="font-mono text-xs uppercase tracking-[0.16em] text-accent">
                Education
              </h2>
              <div className="mt-6 flex gap-4 rounded-2xl border border-line bg-surface p-6">
                <GraduationCap aria-hidden="true" className="mt-1 size-5 shrink-0 text-accent" />
                <div>
                  <h3 className="text-lg font-semibold tracking-tight text-fg">{profile.education.degree}</h3>
                  <p className="mt-1 text-[15px] text-fg/80">{profile.education.institution}</p>
                  <p className="mt-1 font-mono text-xs text-muted">
                    {profile.education.period} · {profile.education.result}
                  </p>
                  <ul className="mt-4 space-y-2">
                    {profile.education.notes.map((n) => (
                      <li key={n} className="text-[15px] leading-relaxed text-muted">
                        {n}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </section>

            <section aria-labelledby="interests-title" className="mt-16">
              <h2 id="interests-title" className="font-mono text-xs uppercase tracking-[0.16em] text-accent">
                Research interests
              </h2>
              <ul className="mt-6 flex flex-wrap gap-2">
                {profile.researchInterests.map((i) => (
                  <li key={i} className="rounded-full border border-line bg-surface px-3.5 py-1.5 text-sm text-fg/85">
                    {i}
                  </li>
                ))}
              </ul>
            </section>

            <section aria-labelledby="creds-title" className="mt-16">
              <h2 id="creds-title" className="font-mono text-xs uppercase tracking-[0.16em] text-accent">
                Certifications, honours and languages
              </h2>
              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-line bg-surface p-6">
                  <h3 className="flex items-center gap-2 font-semibold text-fg">
                    <ShieldCheck aria-hidden="true" className="size-4 text-accent" /> Certifications
                  </h3>
                  <ul className="mt-3 space-y-2 text-[15px] leading-relaxed text-muted">
                    {profile.certifications.map((c) => (
                      <li key={c}>{c}</li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-2xl border border-line bg-surface p-6">
                  <h3 className="flex items-center gap-2 font-semibold text-fg">
                    <Award aria-hidden="true" className="size-4 text-accent" /> Honours and activities
                  </h3>
                  <ul className="mt-3 space-y-2 text-[15px] leading-relaxed text-muted">
                    {profile.honours.map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                    <li>Hackathon participant: {profile.activities.join(" · ")}</li>
                  </ul>
                </div>
                <div className="rounded-2xl border border-line bg-surface p-6 sm:col-span-2">
                  <h3 className="flex items-center gap-2 font-semibold text-fg">
                    <Globe2 aria-hidden="true" className="size-4 text-accent" /> Languages
                  </h3>
                  <dl className="mt-3 space-y-2 text-[15px] leading-relaxed">
                    {profile.languages.map((l) => (
                      <div key={l.name} className="flex flex-col gap-1 sm:flex-row sm:gap-4">
                        <dt className="w-20 shrink-0 text-fg">{l.name}</dt>
                        <dd className="text-muted">{l.level}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>
            </section>

            <section aria-labelledby="skills-title" className="mt-16">
              <h2 id="skills-title" className="font-mono text-xs uppercase tracking-[0.16em] text-accent">
                Skills
              </h2>
              <div className="mt-6">
                <Toolkit withHeading={false} />
              </div>
            </section>
          </div>
        </div>
      </Container>
      <ContactCTA />
    </>
  );
}
