import { profile } from "@/data/profile";
import { profileUrls } from "@/data/social-links";
import type { Publication } from "@/types/content";
import { absoluteUrl, SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "./site";

const PERSON_ID = `${SITE_URL}/#person`;
const WEBSITE_ID = `${SITE_URL}/#website`;

export function personJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": PERSON_ID,
    name: profile.name,
    url: absoluteUrl("/"),
    image: absoluteUrl(profile.photo.src),
    email: `mailto:${profile.email}`,
    jobTitle: "Software Engineer",
    worksFor: { "@type": "Organization", name: "Shabuj Global Education" },
    alumniOf: { "@type": "CollegeOrUniversity", name: "International Islamic University Chittagong" },
    address: { "@type": "PostalAddress", addressLocality: "Chattogram", addressCountry: "BD" },
    sameAs: profileUrls,
    knowsAbout: [
      "Software engineering",
      "Large language model applications",
      "Medical imaging AI",
      "Conformal prediction",
      "Selective prediction",
      "Explainable AI",
    ],
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    name: SITE_NAME,
    url: absoluteUrl("/"),
    description: SITE_DESCRIPTION,
    inLanguage: "en",
    author: { "@id": PERSON_ID },
  };
}

export function profilePageJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    url: absoluteUrl("/about/"),
    mainEntity: { "@id": PERSON_ID },
    isPartOf: { "@id": WEBSITE_ID },
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

/**
 * ScholarlyArticle only for peer-reviewed, published work. Returns null for
 * submitted manuscripts so they are never presented as published in metadata.
 */
export function scholarlyArticleJsonLd(pub: Publication) {
  if (pub.status !== "Published" || !pub.peerReviewed || !pub.doi) return null;
  return {
    "@context": "https://schema.org",
    "@type": "ScholarlyArticle",
    headline: pub.title,
    name: pub.title,
    author: pub.authors.map((a) => (a.self ? { "@id": PERSON_ID, "@type": "Person", name: a.name } : { "@type": "Person", name: a.name })),
    datePublished: String(pub.year),
    ...(pub.series
      ? {
          isPartOf: {
            "@type": "PublicationVolume",
            volumeNumber: pub.series.volume,
            isPartOf: { "@type": "BookSeries", name: pub.series.name },
          },
          publisher: { "@type": "Organization", name: pub.series.publisher },
        }
      : {}),
    pagination: pub.pages,
    sameAs: `https://doi.org/${pub.doi}`,
    identifier: { "@type": "PropertyValue", propertyID: "DOI", value: pub.doi },
    url: absoluteUrl(`/research/${pub.slug}/`),
    keywords: pub.keywords.join(", "),
  };
}
