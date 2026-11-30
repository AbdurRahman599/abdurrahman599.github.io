import { Mail } from "lucide-react";
import type { SocialLink } from "@/types/content";
import { GitHubIcon, LinkedInIcon, OrcidIcon } from "./brand-icons";

export function SocialIcon({ icon, className }: { icon: SocialLink["icon"]; className?: string }) {
  switch (icon) {
    case "github":
      return <GitHubIcon className={className} />;
    case "linkedin":
      return <LinkedInIcon className={className} />;
    case "orcid":
      return <OrcidIcon className={className} />;
    default:
      return <Mail className={className} aria-hidden="true" />;
  }
}
