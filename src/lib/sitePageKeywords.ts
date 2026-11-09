import type { BibleBookMeta } from "@/data/bibleIndex";
import { PROTESTANT_ARTICLES } from "@/data/protestantArticles";
import { articlePath } from "@/data/articleTypes";
import { listBibleBooks, testamentLabel } from "@/lib/bibleBooks";
import { PILLARS } from "@/lib/pillars";

export const HOME_PAGE_KEYWORDS =
  "Faith and Bible homepage, Protestant Scripture hub, English Bible prayers devotionals, Six pillars discipleship";

export const BLOG_PAGE_KEYWORDS =
  "Faith and Bible blog index, Protestant faith articles hub, Scripture prayer study guides catalog";

export const STATIC_PAGE_KEYWORDS: Record<string, string> = {
  "/about":
    "about Faith and Bible, Protestant editorial mission, free Bible study resources team",
  "/donate":
    "support Faith and Bible, donate Protestant Bible resources, Stripe PayPal ministry gift",
  "/contact":
    "contact Faith and Bible, Bible resource questions, Protestant content feedback email",
  "/terms":
    "Faith and Bible terms of use, website terms Protestant quiz editorial",
  "/privacy":
    "Faith and Bible privacy policy, data cookies quiz checkout Protestant site",
  "/quiz":
    "Christian faith quiz Protestant, Bible prayer church assessment, discipleship self check",
  "/checkout":
    "Faith and Bible quiz checkout, Protestant faith assessment purchase",
  "/payment-success":
    "Faith and Bible payment confirmation, quiz purchase receipt Protestant",
  "/quiz-results":
    "Protestant faith quiz results, full score breakdown Faith and Bible",
  "/daily-verse":
    "daily Bible verse Protestant, today Scripture meditation English WEB",
  "/random-bible-verse":
    "random Bible verse generator, surprise Scripture Protestant canon WEB",
  "/bible-verses":
    "Bible verses hub, verse of the day, random verse topics hope strength anxiety healing Protestant WEB",
  "/404":
    "Faith and Bible page not found, missing URL Protestant resources",
};

export function bibleIndexPageKeywords(): string {
  return "Holy Bible online WEB, 66 books Protestant reader, chapter navigation Scripture, read Bible free English";
}

export function bibleBookPageKeywords(book: BibleBookMeta): string {
  const testament = testamentLabel(book.testament);
  return `${book.name} Bible book chapters, read ${book.name} online WEB, ${book.slug} ${testament} Protestant, ${book.name} all chapters`;
}

export function bibleChapterPageKeywords(book: BibleBookMeta, chapter: number): string {
  return `${book.name} ${chapter} WEB, read ${book.name} chapter ${chapter}, ${book.slug} ch ${chapter} Protestant Bible, ${book.name} ${chapter} online`;
}

export function getStaticPageKeywords(path: string): string {
  const keywords = STATIC_PAGE_KEYWORDS[path];
  if (!keywords) {
    throw new Error(`Missing static page keywords for path: ${path}`);
  }
  return keywords;
}

export type PageKeywordEntry = { path: string; keywords: string };

/** Every indexable route's meta keywords (for audits). */
export function collectAllPageKeywordEntries(): PageKeywordEntry[] {
  const entries: PageKeywordEntry[] = [
    { path: "/", keywords: HOME_PAGE_KEYWORDS },
    { path: "/blog", keywords: BLOG_PAGE_KEYWORDS },
    { path: "/bible", keywords: bibleIndexPageKeywords() },
  ];

  for (const pillar of PILLARS) {
    if (pillar.id === "bible") continue;
    entries.push({ path: pillar.path, keywords: pillar.keywords });
  }

  for (const book of listBibleBooks()) {
    entries.push({ path: `/bible/${book.slug}`, keywords: bibleBookPageKeywords(book) });
    for (let chapter = 1; chapter <= book.chapters; chapter++) {
      entries.push({
        path: `/bible/${book.slug}/${chapter}`,
        keywords: bibleChapterPageKeywords(book, chapter),
      });
    }
  }

  for (const article of PROTESTANT_ARTICLES) {
    entries.push({ path: articlePath(article), keywords: article.keywords });
  }

  for (const [path, keywords] of Object.entries(STATIC_PAGE_KEYWORDS)) {
    entries.push({ path, keywords });
  }

  return entries;
}
