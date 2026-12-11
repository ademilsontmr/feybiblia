import type { ArticlePerson } from "@/data/articleTypes";
import { SITE_EMAIL, SITE_NAME, absoluteUrl, isoDateTime, linkTo } from "@/lib/site";
import { ogImageFor } from "@/lib/ogImage";

/** Organization + WebSite graph; on the home page, `page` adds its WebPage node. */
export function organizationJsonLd(page?: { title: string; description: string; links?: string[] }) {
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
      ...(page
        ? [
            {
              "@type": "WebPage",
              "@id": `${absoluteUrl("/")}#webpage`,
              url: absoluteUrl("/"),
              name: page.title,
              description: page.description,
              inLanguage: "es",
              isPartOf: { "@id": `${absoluteUrl("/")}#website` },
              about: { "@id": `${absoluteUrl("/")}#organization` },
              publisher: { "@id": `${absoluteUrl("/")}#organization` },
              image: pageImageObject("/", page.title),
              primaryImageOfPage: pageImageObject("/", page.title),
              ...(page.links?.length && { significantLink: page.links.map((l) => absoluteUrl(linkTo(l))) }),
            },
          ]
        : []),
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
  wordCount,
  readMinutes,
  citedChapters,
}: {
  headline: string;
  description: string;
  path: string;
  datePublished?: string;
  dateModified?: string;
  section?: string;
  keywords?: string;
  person?: ArticlePerson;
  wordCount?: number;
  readMinutes?: number;
  /** Bible chapters the article quotes, emitted as `mentions` (linked chapter pages). */
  citedChapters?: { name: string; path: string }[];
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
    ...(datePublished && { datePublished: isoDateTime(datePublished) }),
    ...((dateModified || datePublished) && { dateModified: isoDateTime((dateModified || datePublished)!) }),
    author: editorialTeamRef(),
    publisher: publisherRef(),
    isPartOf: { "@id": WEBSITE_ID() },
    ...(section && { articleSection: section }),
    ...(keywords && { keywords }),
    ...(person && { about: personJsonLd(person) }),
    ...(wordCount && { wordCount }),
    ...(readMinutes && { timeRequired: `PT${readMinutes}M` }),
    ...(citedChapters?.length && {
      mentions: citedChapters.slice(0, 12).map((c) => ({
        "@type": "Chapter",
        "@id": `${absoluteUrl(c.path)}#chapter`,
        name: c.name,
        url: absoluteUrl(c.path),
      })),
    }),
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
export function bibleBookJsonLd(
  book: BookLike,
  chapterPath: (n: number) => string,
  bookPath: string,
  extra?: { description?: string; abstract?: string }
) {
  const url = absoluteUrl(bookPath);
  return {
    "@context": "https://schema.org",
    "@type": "Book",
    "@id": `${url}#book`,
    name: book.name,
    ...(extra?.description && { description: extra.description }),
    ...(extra?.abstract && { abstract: extra.abstract }),
    url,
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    inLanguage: "es",
    isAccessibleForFree: true,
    genre: book.testament === "old" ? "Antiguo Testamento" : "Nuevo Testamento",
    image: pageImageObject(bookPath, book.name),
    isPartOf: RV1909_BIBLE,
    publisher: publisherRef(),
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
  opts: {
    path: string;
    bookPath: string;
    description: string;
    verseCount?: number;
    /** "Salmo 23" / "Juan 3". */
    label: string;
    /** Editorial chapter summary, when there is one. */
    abstract?: string;
  }
) {
  const url = absoluteUrl(opts.path);
  return {
    "@context": "https://schema.org",
    "@type": "Chapter",
    "@id": `${url}#chapter`,
    name: `${opts.label} — Reina-Valera 1909`,
    headline: opts.label,
    description: opts.description,
    ...(opts.abstract && { abstract: opts.abstract }),
    url,
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    position: chapter,
    inLanguage: "es",
    image: pageImageObject(opts.path, `${book.name} — Reina-Valera 1909`),
    isAccessibleForFree: true,
    ...(opts.verseCount && { pagination: `1-${opts.verseCount}` }),
    isPartOf: { "@type": "Book", "@id": `${absoluteUrl(opts.bookPath)}#book`, name: book.name, isPartOf: RV1909_BIBLE },
    publisher: publisherRef(),
  };
}

/**
 * Meta description for a chapter page. Quotes the chapter's featured verse (the one articles cite most)
 * when there is one, otherwise verse 1.
 */
export function bibleChapterDescription(
  chapterLabel: string,
  quoted?: { verse: number; text: string },
  verseCount?: number
) {
  const tail = verseCount
    ? ` Lee los ${verseCount} versículos de ${chapterLabel} en la Reina-Valera 1909.`
    : ` Lee ${chapterLabel} completo en la Reina-Valera 1909.`;
  if (!quoted?.text) return `${chapterLabel} en línea.${tail}`;
  const label = `${chapterLabel}:${quoted.verse}`;
  const room = 158 - tail.length - `${label}: «».`.length;
  const clean = quoted.text.replace(/\s+/g, " ").trim().replace(/[.,;:]+$/, "");
  let quote = clean;
  if (quote.length > room) {
    quote = quote.slice(0, room);
    quote = quote.slice(0, Math.max(quote.lastIndexOf(" "), 20)).replace(/[,;:.\s]+$/, "") + "…";
  }
  return `${label}: «${quote}».${tail}`;
}

/** Rich-text markers (`[text](/path)`, `**bold**`) are for the page; schema.org text must be plain. */
export function plainText(text: string): string {
  return text
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/\*\*([^*]+)\*\*/g, "$1")
    .replace(/\s+/g, " ")
    .trim();
}

export function faqPageJsonLd(items: { question: string; answer: string }[], path?: string) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    ...(path && { "@id": `${absoluteUrl(linkTo(path))}#faq` }),
    inLanguage: "es",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: plainText(item.question),
      acceptedAnswer: {
        "@type": "Answer",
        text: plainText(item.answer),
      },
    })),
  };
}

export function breadcrumbJsonLd(crumbs: { name: string; path: string }[]) {
  const last = crumbs[crumbs.length - 1];
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    ...(last && { "@id": `${absoluteUrl(linkTo(last.path))}#breadcrumb` }),
    itemListElement: crumbs.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      item: absoluteUrl(linkTo(c.path)),
    })),
  };
}

/**
 * Google's structured-data parser rejects full dates before the Gregorian calendar (1583): a reformer born
 * "1484-01-01" fails as an invalid Date. Those keep only the year, which it accepts.
 */
function schemaDate(date: string): string {
  const year = Number(date.slice(0, 4));
  return date.length > 4 && year < 1583 ? String(year) : date;
}

/** schema.org Person for the subject of a biography. */
export function personJsonLd(p: ArticlePerson) {
  return {
    "@type": "Person",
    name: p.name,
    ...(p.alternateName?.length && { alternateName: p.alternateName }),
    ...(p.birthDate && { birthDate: schemaDate(p.birthDate) }),
    ...(p.deathDate && { deathDate: schemaDate(p.deathDate) }),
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
      parentOrganization: { "@type": "Organization", "@id": `${absoluteUrl("/")}#organization`, name: SITE_NAME, url: absoluteUrl("/") },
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
export function webPageJsonLd({
  title,
  description,
  path,
  hasBreadcrumb,
}: {
  title: string;
  description: string;
  path: string;
  /** The page also emits breadcrumbJsonLd: link to it. */
  hasBreadcrumb?: boolean;
}) {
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
    ...(hasBreadcrumb && { breadcrumb: { "@id": `${absoluteUrl(linkTo(clean))}#breadcrumb` } }),
  };
}

/**
 * Hub / listing page: CollectionPage whose mainEntity is the ItemList of what it links to, tied to the
 * site graph and its breadcrumb. One builder for the React page and the static prerender.
 */
export function collectionPageJsonLd({
  title,
  description,
  path,
  keywords,
  items,
  listName,
  crumbs,
}: {
  title: string;
  description: string;
  path: string;
  keywords?: string;
  items: { name: string; path: string }[];
  listName?: string;
  crumbs?: { name: string; path: string }[];
}) {
  const url = absoluteUrl(linkTo(path));
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${url}#webpage`,
    url,
    name: title,
    description,
    inLanguage: "es",
    ...(keywords && { keywords }),
    image: pageImageObject(path, title),
    primaryImageOfPage: pageImageObject(path, title),
    isPartOf: { "@id": WEBSITE_ID() },
    publisher: { "@id": ORG_ID() },
    ...(crumbs?.length && { breadcrumb: { "@id": `${url}#breadcrumb` } }),
    mainEntity: {
      "@type": "ItemList",
      "@id": `${url}#itemlist`,
      ...(listName && { name: listName }),
      numberOfItems: items.length,
      itemListElement: items.map((item, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: item.name,
        url: absoluteUrl(linkTo(item.path)),
      })),
    },
  };
}
