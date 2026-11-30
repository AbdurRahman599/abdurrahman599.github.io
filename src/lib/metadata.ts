import type { Metadata } from "next";
import { absoluteUrl, SITE_NAME } from "./site";

export const OG_IMAGE = {
  url: "/og.png",
  width: 1200,
  height: 630,
  alt: "Abdur Rahman — Reliable software. Trustworthy AI.",
} as const;

interface PageMetaInput {
  title: string;
  description: string;
  path: string;
  type?: "website" | "article" | "profile";
}

/** Per-page metadata with canonical URL, Open Graph and Twitter cards. */
export function buildMetadata({ title, description, path, type = "website" }: PageMetaInput): Metadata {
  const url = absoluteUrl(path);
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type,
      url,
      title,
      description,
      siteName: SITE_NAME,
      locale: "en_US",
      images: [OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [OG_IMAGE.url],
    },
  };
}
