import type { SocialLink } from "@/types/content";
import { profile } from "./profile";

export const socialLinks: SocialLink[] = [
  { label: "Email", href: `mailto:${profile.email}`, handle: profile.email, icon: "mail" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/abdur-rahman9/", handle: "in/abdur-rahman9", icon: "linkedin" },
  { label: "GitHub", href: "https://github.com/AbdurRahman599", handle: "AbdurRahman599", icon: "github" },
  { label: "ORCID", href: `https://orcid.org/${profile.orcid}`, handle: profile.orcid, icon: "orcid" },
  { label: "Google Scholar", href: "https://scholar.google.com/citations?user=syFvau0AAAAJ", handle: "Publications & citations", icon: "scholar" },
];

/** Profiles only (no mailto), used in structured data `sameAs`. */
export const profileUrls = socialLinks.filter((l) => l.icon !== "mail").map((l) => l.href);
