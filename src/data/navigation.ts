import type { NavItem } from "@/types/content";

/**
 * Primary navigation. "Insights" is intentionally absent: there are no
 * published posts yet (see docs/context/portfolio/decisions.md).
 */
export const mainNav: NavItem[] = [
  { label: "About", href: "/about/" },
  { label: "Experience", href: "/experience/" },
  { label: "Projects", href: "/projects/" },
  { label: "Research", href: "/research/" },
  { label: "Contact", href: "/contact/" },
];
