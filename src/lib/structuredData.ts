import { SITE_EMAIL, SITE_NAME, absoluteUrl, linkTo } from "@/lib/site";

export function organizationJsonLd() {
  const logo = absoluteUrl("/apple-touch-icon.png");
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${absoluteUrl("/")}#organization`,
        name: SITE_NAME,
        url: absoluteUrl("/"),
        logo: {
          "@type": "ImageObject",
          url: logo,
        },
        email: SITE_EMAIL,
      },
      {
        "@type": "WebSite",
        "@id": `${absoluteUrl("/")}#website`,
        url: absoluteUrl("/"),
        name: SITE_NAME,
        publisher: { "@id": `${absoluteUrl("/")}#organization` },
        inLanguage: "es",
      },
    ],
  };
}

export function articleJsonLd({
  headline,
  description,
  path,
  datePublished,
  dateModified,
}: {
  headline: string;
  description: string;
  path: string;
  datePublished?: string;
  dateModified?: string;
}) {
  const url = absoluteUrl(path);
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline,
    description,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": url,
    },
    ...(datePublished && { datePublished }),
    ...(dateModified && { dateModified }),
    author: {
      "@type": "Organization",
      name: `Equipo editorial de ${SITE_NAME}`,
    },
    publisher: {
      "@type": "Organization",
      name: SITE_NAME,
      logo: {
        "@type": "ImageObject",
        url: absoluteUrl("/apple-touch-icon.png"),
      },
    },
    inLanguage: "es",
  };
}

export function faqPageJsonLd(items: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export function breadcrumbJsonLd(crumbs: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      item: absoluteUrl(linkTo(c.path)),
    })),
  };
}

const PAGE_TYPES: Record<string, string> = {
  "/acerca-de": "AboutPage",
  "/contacto": "ContactPage",
};

/** Default WebPage node for pages without their own schema (about, contact, legal, donate, quiz). */
export function webPageJsonLd({ title, description, path }: { title: string; description: string; path: string }) {
  const clean = path.replace(/\/$/, "") || "/";
  return {
    "@context": "https://schema.org",
    "@type": PAGE_TYPES[clean] ?? "WebPage",
    "@id": `${absoluteUrl(linkTo(clean))}#webpage`,
    url: absoluteUrl(linkTo(clean)),
    name: title,
    description,
    inLanguage: "es",
    isPartOf: { "@id": `${absoluteUrl("/")}#website` },
    publisher: { "@id": `${absoluteUrl("/")}#organization` },
  };
}
