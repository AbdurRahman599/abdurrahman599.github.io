import Link from "next/link";
import type { AnchorHTMLAttributes, ReactNode } from "react";
import { isExternalHref } from "@/lib/utils";

type Props = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & {
  href: string;
  children: ReactNode;
};

/**
 * Internal routes use next/link. External links open in a new tab with
 * rel="noopener noreferrer" and announce that to screen readers. mailto links
 * and same-site files (PDFs) are plain anchors.
 */
export function SmartLink({ href, children, ...rest }: Props) {
  if (href.startsWith("mailto:")) {
    return (
      <a href={href} {...rest}>
        {children}
      </a>
    );
  }
  if (isExternalHref(href)) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" {...rest}>
        {children}
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
    );
  }
  if (/\.[a-z0-9]+$/i.test(href)) {
    return (
      <a href={href} {...rest}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} {...rest}>
      {children}
    </Link>
  );
}
