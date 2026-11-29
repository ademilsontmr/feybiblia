import type { ArticlePerson } from "@/data/articleTypes";
import { SITE_EMAIL, SITE_NAME, absoluteUrl, linkTo } from "@/lib/site";
import { ogImageFor } from "@/lib/ogImage";

export function organizationJsonLd() {
  const logo = absoluteUrl("/logo-512.png");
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
          width: 512,
          height: 512,
        },
        image: defaultImageObject(),
        description:
          "Recursos protestantes gratuitos en español: la Biblia Reina-Valera 1909, oraciones, devocionales y estudio bíblico.",
        email: SITE_EMAIL,
        areaServed: ["Latinoamérica", "Estados Unidos"],
        knowsLanguage: "es",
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

const ORG_ID = () => `${absoluteUrl("/")}#organization`;
const WEBSITE_ID = () => `${absoluteUrl("/")}#website`;

/** The page's generated card (public/og/**) as a schema.org ImageObject. */
export function pageImageObject(path: string, title: string) {
  const img = ogImageFor(path, title);
  return { "@type": "ImageObject", url: img.url, width: img.width, height: img.height, caption: img.alt };
}

/** Default social/schema image (1200×630). */
export function defaultImageObject() {
  return {
    "@type": "ImageObject",
    url: absoluteUrl("/og-image.png"),
    width: 1200,
    height: 630,
  };
}

function publisherRef() {
  return {
    "@type": "Organization",
    "@id": ORG_ID(),
    name: SITE_NAME,
    url: absoluteUrl("/"),
    logo: { "@type": "ImageObject", url: absoluteUrl("/logo-512.png"), width: 512, height: 512 },
  };
}

export function articleJsonLd({
  headline,
  description,
  path,
  datePublished,
  dateModified,
  section,
  keywords,
  person,
}: {
  headline: string;
  description: string;
  path: string;
  datePublished?: string;
  dateModified?: string;
  section?: string;
  keywords?: string;
  person?: ArticlePerson;
}) {
  const url = absoluteUrl(path);
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": `${url}#article`,
    headline: headline.slice(0, 110),
    description,
    url,
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    image: pageImageObject(path, headline),
    ...(datePublished && { datePublished }),
    ...((dateModified || datePublished) && { dateModified: dateModified || datePublished }),
    author: editorialTeamRef(),
    publisher: publisherRef(),
    isPartOf: { "@id": WEBSITE_ID() },
    ...(section && { articleSection: section }),
    ...(keywords && { keywords }),
    ...(person && { about: personJsonLd(person) }),
    inLanguage: "es",
    isAccessibleForFree: true,
  };
}

const RV1909_BIBLE = {
  "@type": "Book",
  name: "La Santa Biblia — Reina-Valera 1909",
  alternateName: "RV1909",
  inLanguage: "es",
  datePublished: "1909",
  copyrightNotice: "Dominio público",
  url: absoluteUrl("/biblia/"),
};

type BookLike = { slug: string; name: string; chapters: number; testament: "old" | "new" };

/** Book page (e.g. /biblia/genesis/): the book as part of the RV1909 Bible, with its chapters. */
export function bibleBookJsonLd(book: BookLike, chapterPath: (n: number) => string, bookPath: string) {
  const url = absoluteUrl(bookPath);
  return {
    "@context": "https://schema.org",
    "@type": "Book",
    "@id": `${url}#book`,
    name: book.name,
    url,
    inLanguage: "es",
    genre: book.testament === "old" ? "Antiguo Testamento" : "Nuevo Testamento",
    image: pageImageObject(bookPath, book.name),
    isPartOf: RV1909_BIBLE,
    publisher: { "@id": ORG_ID() },
    hasPart: Array.from({ length: book.chapters }, (_, i) => ({
      "@type": "Chapter",
      name: `${book.name} ${i + 1}`,
      position: i + 1,
      url: absoluteUrl(chapterPath(i + 1)),
    })),
  };
}

/** Chapter page: a Chapter of the book, with the chapter text described by its first verse. */
export function bibleChapterJsonLd(
  book: BookLike,
  chapter: number,
  opts: { path: string; bookPath: string; description: string; verseCount?: number }
) {
  const url = absoluteUrl(opts.path);
  return {
    "@context": "https://schema.org",
    "@type": "Chapter",
    "@id": `${url}#chapter`,
    name: `${book.name} ${chapter} — Reina-Valera 1909`,
    headline: `${book.name} ${chapter}`,
    description: opts.description,
    url,
    position: chapter,
    inLanguage: "es",
    image: pageImageObject(opts.path, `${book.name} — Reina-Valera 1909`),
    isAccessibleForFree: true,
    ...(opts.verseCount && { pagination: `1-${opts.verseCount}` }),
    isPartOf: { "@type": "Book", "@id": `${absoluteUrl(opts.bookPath)}#book`, name: book.name, isPartOf: RV1909_BIBLE },
    publisher: { "@id": ORG_ID() },
  };
}

/** Meta description for a chapter, led by its first verse when the text is available. */
export function bibleChapterDescription(bookName: string, chapter: number, firstVerse?: string, verseCount?: number) {
  const tail = verseCount
    ? ` Lee los ${verseCount} versículos de ${bookName} ${chapter} en la Reina-Valera 1909.`
    : ` Lee ${bookName} ${chapter} completo en la Reina-Valera 1909.`;
  if (!firstVerse) return `${bookName} capítulo ${chapter} en línea.${tail}`;
  const room = 158 - tail.length - `${bookName} ${chapter}:1: «».`.length;
  const clean = firstVerse.replace(/\s+/g, " ").trim().replace(/[.,;:]+$/, "");
  let quote = clean;
  if (quote.length > room) {
    quote = quote.slice(0, room);
    quote = quote.slice(0, Math.max(quote.lastIndexOf(" "), 20)).replace(/[,;:.\s]+$/, "") + "…";
  }
  return `${bookName} ${chapter}:1: «${quote}».${tail}`;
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

/** schema.org Person for the subject of a biography. */
export function personJsonLd(p: ArticlePerson) {
  return {
    "@type": "Person",
    name: p.name,
    ...(p.alternateName?.length && { alternateName: p.alternateName }),
    ...(p.birthDate && { birthDate: p.birthDate }),
    ...(p.deathDate && { deathDate: p.deathDate }),
    ...(p.birthPlace && { birthPlace: { "@type": "Place", name: p.birthPlace } }),
    ...(p.deathPlace && { deathPlace: { "@type": "Place", name: p.deathPlace } }),
    ...(p.nationality && { nationality: p.nationality }),
    ...(p.jobTitle && { jobTitle: p.jobTitle }),
    ...(p.sameAs?.length && { sameAs: p.sameAs }),
  };
}

/** The editorial team that signs every article; described on /equipo-editorial/. */
export function editorialTeamRef() {
  return {
    "@type": "Organization",
    "@id": `${absoluteUrl("/equipo-editorial/")}#equipo`,
    name: `Equipo editorial de ${SITE_NAME}`,
    url: absoluteUrl("/equipo-editorial/"),
  };
}

export function editorialTeamJsonLd({ title, description, path }: { title: string; description: string; path: string }) {
  const url = absoluteUrl(linkTo(path));
  return {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    "@id": `${url}#webpage`,
    url,
    name: title,
    description,
    inLanguage: "es",
    image: pageImageObject(path, title),
    primaryImageOfPage: pageImageObject(path, title),
    isPartOf: { "@id": `${absoluteUrl("/")}#website` },
    publisher: { "@id": `${absoluteUrl("/")}#organization` },
    mainEntity: {
      ...editorialTeamRef(),
      description:
        "Equipo de creyentes protestantes que escribe y revisa las guías bíblicas, oraciones y devocionales de Fe y Biblia.",
      parentOrganization: { "@id": `${absoluteUrl("/")}#organization` },
      knowsLanguage: "es",
      knowsAbout: ["Biblia", "Reina-Valera 1909", "Protestantismo", "Reforma protestante", "Oración", "Vida cristiana"],
    },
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
    image: pageImageObject(clean, title),
    primaryImageOfPage: pageImageObject(clean, title),
    isPartOf: { "@id": `${absoluteUrl("/")}#website` },
    publisher: { "@id": `${absoluteUrl("/")}#organization` },
  };
}
