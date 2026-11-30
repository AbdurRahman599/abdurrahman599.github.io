import { experience } from "@/data/experience";
import { profile } from "@/data/profile";
import { formatPeriod } from "@/lib/utils";
import { ArrowLink } from "../ui/arrow-link";
import { Container } from "../ui/container";
import { SectionHeading } from "../ui/section-heading";

export function CareerPreview() {
  return (
    <section aria-labelledby="career-title" className="border-t border-line bg-bg-2/40 py-20 sm:py-28">
      <Container>
        <SectionHeading
          id="career-title"
          index="03"
          eyebrow="Career"
          title="Engineering by day, research alongside."
          action={<ArrowLink href="/experience/">Full experience</ArrowLink>}
        />
        <ol className="mt-14 border-t border-line">
          {experience.map((role) => (
            <li key={role.id} className="reveal grid gap-2 border-b border-line py-6 md:grid-cols-12 md:gap-6">
              <p className="font-mono text-xs leading-6 text-muted md:col-span-3">{formatPeriod(role.start, role.end)}</p>
              <div className="md:col-span-6">
                <h3 className="text-lg font-semibold tracking-tight text-fg">{role.title}</h3>
                <p className="text-[15px] text-muted">{role.organization}</p>
              </div>
              <p className="font-mono text-xs leading-6 text-muted md:col-span-3 md:text-right">
                <span className="rounded-full border border-line px-2 py-0.5">{role.category}</span>
              </p>
            </li>
          ))}
          <li className="reveal grid gap-2 py-6 md:grid-cols-12 md:gap-6">
            <p className="font-mono text-xs leading-6 text-muted md:col-span-3">{profile.education.period}</p>
            <div className="md:col-span-6">
              <h3 className="text-lg font-semibold tracking-tight text-fg">{profile.education.degree}</h3>
              <p className="text-[15px] text-muted">
                {profile.education.institution} · {profile.education.result}
              </p>
            </div>
            <p className="font-mono text-xs leading-6 text-muted md:col-span-3 md:text-right">
              <span className="rounded-full border border-line px-2 py-0.5">Education</span>
            </p>
          </li>
        </ol>
      </Container>
    </section>
  );
}
