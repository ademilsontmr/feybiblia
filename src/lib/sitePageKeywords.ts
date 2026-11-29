import type { BibleBookMeta } from "@/data/bibleIndex";
import { ARTICLE_CATALOG } from "@/data/articleCatalog";
import { articlePath } from "@/data/articleTypes";
import { listBibleBooks, testamentLabel } from "@/lib/bibleBooks";
import { PILLARS } from "@/lib/pillars";

export {
  BLOG_PAGE_KEYWORDS,
  HOME_PAGE_KEYWORDS,
  STATIC_PAGE_KEYWORDS,
  getStaticPageKeywords,
} from "@/lib/staticPageKeywords";

import { HOME_PAGE_KEYWORDS, BLOG_PAGE_KEYWORDS, STATIC_PAGE_KEYWORDS } from "@/lib/staticPageKeywords";

export function bibleIndexPageKeywords(): string {
  return "Santa Biblia en línea Reina-Valera 1909, 66 libros Biblia protestante, leer la Biblia por capítulos, Biblia gratis en español";
}

export function bibleBookPageKeywords(book: BibleBookMeta): string {
  const testament = testamentLabel(book.testament);
  return `libro de ${book.name} Biblia capítulos, leer ${book.name} en línea Reina-Valera 1909, ${book.slug} ${testament} protestante, ${book.name} todos los capítulos`;
}

export function bibleChapterPageKeywords(book: BibleBookMeta, chapter: number): string {
  return `${book.name} ${chapter} RV1909, leer ${book.name} capítulo ${chapter}, ${book.slug} cap ${chapter} Biblia protestante, ${book.name} ${chapter} en línea`;
}

export type PageKeywordEntry = { path: string; keywords: string };

/** Every indexable route's meta keywords (for audits). */
export function collectAllPageKeywordEntries(): PageKeywordEntry[] {
  const entries: PageKeywordEntry[] = [
    { path: "/", keywords: HOME_PAGE_KEYWORDS },
    { path: "/blog", keywords: BLOG_PAGE_KEYWORDS },
    { path: "/biblia", keywords: bibleIndexPageKeywords() },
  ];

  for (const pillar of PILLARS) {
    if (pillar.id === "biblia") continue;
    entries.push({ path: pillar.path, keywords: pillar.keywords });
  }

  for (const book of listBibleBooks()) {
    entries.push({ path: `/biblia/${book.slug}`, keywords: bibleBookPageKeywords(book) });
    for (let chapter = 1; chapter <= book.chapters; chapter++) {
      entries.push({
        path: `/biblia/${book.slug}/${chapter}`,
        keywords: bibleChapterPageKeywords(book, chapter),
      });
    }
  }

  for (const article of ARTICLE_CATALOG) {
    entries.push({ path: articlePath(article), keywords: article.keywords });
  }

  for (const [path, keywords] of Object.entries(STATIC_PAGE_KEYWORDS)) {
    entries.push({ path, keywords });
  }

  return entries;
}
