import Link from "next/link";
import { mainNav } from "@/data/navigation";
import { profile } from "@/data/profile";
import { socialLinks } from "@/data/social-links";
import { SmartLink } from "../ui/smart-link";
import { SocialIcon } from "../ui/social-icon";
import { Monogram } from "./monogram";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line bg-bg-2/40">
      <div className="mx-auto grid w-full max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-12 lg:px-8">
        <div className="md:col-span-5">
          <div className="flex items-center gap-3">
            <Monogram />
            <span className="text-sm font-semibold tracking-tight text-fg">{profile.name}</span>
          </div>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted">
            Software engineer and researcher in trustworthy, risk-aware AI for medical imaging. {profile.location}.
          </p>
        </div>

        <nav aria-label="Footer" className="md:col-span-3">
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-muted">Pages</p>
          <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-1 md:grid-cols-1">
            {mainNav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="inline-flex min-h-9 items-center text-sm text-muted hover:text-fg">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="md:col-span-4">
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-muted">Elsewhere</p>
          <ul className="mt-4 space-y-1">
            {socialLinks.map((link) => (
              <li key={link.label}>
                <SmartLink href={link.href} className="group inline-flex min-h-9 items-center gap-3 text-sm text-muted hover:text-fg">
                  <SocialIcon icon={link.icon} className="size-4 shrink-0" />
                  <span>
                    {link.label}
                    <span className="ml-2 font-mono text-xs text-muted/80 group-hover:text-muted">{link.handle}</span>
                  </span>
                </SmartLink>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-line">
        <div className="mx-auto flex w-full max-w-7xl flex-col gap-2 px-4 py-6 font-mono text-xs text-muted sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <p>
            © {year} {profile.name}
          </p>
          <p>Built with Next.js · statically exported to GitHub Pages</p>
        </div>
      </div>
    </footer>
  );
}
