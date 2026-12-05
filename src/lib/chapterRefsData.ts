import { CHAPTER_ARTICLE_REFS } from "@/data/generated/chapterArticleRefs.generated";
import { CHAPTER_SUMMARIES } from "@/data/chapterSummaries";
import { chapterRefsKey } from "@/lib/chapterArticleRefs";

export type ChapterCitingArticle = { pillar: string; slug: string };

export type ChapterExtras = {
  /** Editorial summary (src/data/chapterSummaries.ts), when the chapter has one. */
  summary?: string;
  /** Verse to highlight: the editorial key verse, else the verse articles cite most. */
  featuredVerse?: number;
  /** Display text for the featured verse when it must differ from the full verse (psalm titles). */
  featuredQuote?: string;
  /** Articles that cite this chapter (see scripts/emit-article-catalog.mjs). */
  articles: ChapterCitingArticle[];
};

export function getChapterExtras(bookSlug: string, chapter: number): ChapterExtras {
  const key = chapterRefsKey(bookSlug, chapter);
  const refs = CHAPTER_ARTICLE_REFS[key];
  const editorial = CHAPTER_SUMMARIES[key];
  return {
    summary: editorial?.summary,
    featuredVerse: editorial?.keyVerse ?? refs?.verse,
    featuredQuote: editorial?.quote,
    articles: (refs?.articles ?? []).map((id) => {
      const [pillar, slug] = id.split("/");
      return { pillar, slug };
    }),
  };
}

/** The verse a chapter page highlights and quotes: its featured verse when present, else the first substantive verse. */
export function pickQuotedVerse(
  verses: { verse: number; text: string }[] | undefined,
  extras: Pick<ChapterExtras, "featuredVerse" | "featuredQuote">
): { verse: number; text: string; featured: boolean } | undefined {
  if (!verses?.length) return undefined;
  const featured = extras.featuredVerse ? verses.find((v) => v.verse === extras.featuredVerse) : undefined;
  if (featured) return { verse: featured.verse, text: extras.featuredQuote ?? featured.text, featured: true };
  // Verse 1 is often a narrative formula ("Y respondió Job, y dijo"); quote the first substantive verse instead.
  const substantive = verses.find((v) => v.text.replace(/\s+/g, " ").trim().length >= 60) ?? verses[0];
  return { verse: substantive.verse, text: substantive.text, featured: false };
}

/** "Salmo 23" for a single psalm, otherwise "Juan 3". */
export function chapterLabel(book: { slug: string; name: string }, chapter: number): string {
  return book.slug === "salmos" ? `Salmo ${chapter}` : `${book.name} ${chapter}`;
}

/** Anchor id of one verse on a chapter page, e.g. #v16. */
export function verseAnchorId(verse: number): string {
  return `v${verse}`;
}

/** Book page extras: chapters with an editorial summary and the articles that cite the book most. */
export function getBookExtras(bookSlug: string): {
  summarizedChapters: { chapter: number; summary: string }[];
  articles: ChapterCitingArticle[];
} {
  const prefix = `${bookSlug}/`;
  const summarizedChapters = Object.entries(CHAPTER_SUMMARIES)
    .filter(([key]) => key.startsWith(prefix))
    .map(([key, s]) => ({ chapter: Number(key.slice(prefix.length)), summary: s.summary }))
    .sort((a, b) => a.chapter - b.chapter);

  // Rank articles by how many of this book's chapters they are listed under.
  const counts = new Map<string, number>();
  for (const [key, refs] of Object.entries(CHAPTER_ARTICLE_REFS)) {
    if (!key.startsWith(prefix)) continue;
    for (const id of refs.articles) counts.set(id, (counts.get(id) ?? 0) + 1);
  }
  const articles = [...counts.entries()]
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .slice(0, 6)
    .map(([id]) => {
      const [pillar, slug] = id.split("/");
      return { pillar, slug };
    });
  return { summarizedChapters, articles };
}

/** First sentence of a summary, for compact lists. */
export function firstSentence(text: string): string {
  const m = text.match(/^.+?[.!?»](?=\s|$)/);
  return m ? m[0] : text;
}
