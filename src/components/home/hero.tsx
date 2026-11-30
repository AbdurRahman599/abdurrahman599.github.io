import { ArrowRight, Download, MapPin } from "lucide-react";
import Image from "next/image";
import { profile } from "@/data/profile";
import { socialLinks } from "@/data/social-links";
import { ButtonLink } from "../ui/button-link";
import { Container } from "../ui/container";
import { SmartLink } from "../ui/smart-link";
import { SocialIcon } from "../ui/social-icon";
import { GateMotif } from "./gate-motif";

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden border-b border-line">
      {/* Decorative background: hairline grid + soft accent glow */}
      <div aria-hidden="true" className="bg-grid mask-fade-b pointer-events-none absolute inset-0" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 h-[520px] w-[900px] -translate-x-1/2 rounded-full blur-3xl"
        style={{ background: "radial-gradient(closest-side, var(--glow), transparent)" }}
      />

      <Container className="relative grid gap-12 pb-16 pt-14 sm:pt-20 lg:grid-cols-12 lg:gap-8 lg:pb-24 lg:pt-24">
        <div className="lg:col-span-7">
          <p className="enter flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-xs uppercase tracking-[0.16em] text-muted" style={{ ["--i" as string]: 0 }}>
            <span className="inline-flex items-center gap-2 rounded-full border border-line bg-surface/70 px-3 py-1 normal-case tracking-normal">
              <span aria-hidden="true" className="pulse-dot size-1.5 rounded-full bg-ok" />
              Open to funded MS/PhD positions
            </span>
            <span className="inline-flex items-center gap-1.5">
              <MapPin aria-hidden="true" className="size-3.5" />
              {profile.location}
            </span>
          </p>

          <h1
            id="hero-title"
            className="enter mt-8 text-balance text-[clamp(2.6rem,1.4rem+5.2vw,5.25rem)] font-semibold leading-[1.02] tracking-[-0.035em] text-fg"
            style={{ ["--i" as string]: 1 }}
          >
            <span className="block">{profile.headline[0]}</span>
            <span className="block text-muted">
              {profile.headline[1].replace(".", "")}
              <span className="text-accent">.</span>
            </span>
          </h1>

          <p className="enter mt-6 font-mono text-sm text-accent" style={{ ["--i" as string]: 2 }}>
            {profile.name} — {profile.role}
          </p>

          <p className="enter mt-4 max-w-2xl text-pretty text-lg leading-relaxed text-muted" style={{ ["--i" as string]: 3 }}>
            {profile.intro}
          </p>

          <div className="enter mt-9 flex flex-wrap items-center gap-3" style={{ ["--i" as string]: 4 }}>
            <ButtonLink href="/projects/">
              Explore my work
              <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-0.5" />
            </ButtonLink>
            <ButtonLink href="/contact/" variant="secondary">
              Get in touch
            </ButtonLink>
            <ButtonLink href={profile.documents.academicCv} variant="ghost">
              <Download aria-hidden="true" className="size-4" />
              Academic CV <span className="sr-only">(PDF)</span>
            </ButtonLink>
          </div>

          <ul className="enter mt-10 flex flex-wrap items-center gap-2" style={{ ["--i" as string]: 5 }} aria-label="Profiles">
            {socialLinks.map((link) => (
              <li key={link.label}>
                <SmartLink
                  href={link.href}
                  className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-transparent px-3 text-sm text-muted transition-colors hover:border-line hover:bg-surface hover:text-fg"
                >
                  <SocialIcon icon={link.icon} className="size-4" />
                  {link.label}
                </SmartLink>
              </li>
            ))}
          </ul>
        </div>

        <div className="enter lg:col-span-5 lg:pl-6" style={{ ["--i" as string]: 3 }}>
          <figure className="relative mx-auto max-w-md rounded-2xl border border-line bg-surface p-3 shadow-card lg:ml-auto">
            <div className="relative overflow-hidden rounded-xl border border-line">
              <Image
                src={profile.photo.src}
                alt={profile.photo.alt}
                width={profile.photo.width}
                height={profile.photo.height}
                priority
                sizes="(min-width: 1024px) 420px, 90vw"
                className="aspect-square w-full object-cover"
              />
            </div>
            <figcaption className="px-2 pb-1 pt-4">
              <dl className="divide-y divide-line">
                {profile.now.map((row) => (
                  <div key={row.label} className="grid grid-cols-[6.5rem_1fr] gap-3 py-2.5 text-sm">
                    <dt className="font-mono text-xs uppercase tracking-[0.12em] text-muted">{row.label}</dt>
                    <dd className="text-fg">{row.value}</dd>
                  </div>
                ))}
              </dl>
            </figcaption>
          </figure>
          <GateMotif className="mx-auto mt-6 max-w-md lg:ml-auto" />
        </div>
      </Container>
    </section>
  );
}
