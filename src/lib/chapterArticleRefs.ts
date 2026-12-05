import type { ProtestantArticle } from "@/data/articleTypes";
import { BIBLE_BOOKS } from "@/data/bibleIndex";
import { SCRIPTURE_REFERENCE_REGEX, bibleChapterPath, resolveBookSlug } from "@/lib/bibleReferenceLink";

/** Articles that cite one Bible chapter, plus the verse of that chapter the articles cite most. */
export type ChapterArticleRefs = {
  /** Most-cited verse number in this chapter, when any article cites a specific verse. */
  verse?: number;
  /** "pillar/slug" of citing articles, most citations first. */
  articles: string[];
};

/** Keyed by "bookSlug/chapter", e.g. "juan/3". */
export type ChapterArticleRefsMap = Record<string, ChapterArticleRefs>;

export const MAX_ARTICLES_PER_CHAPTER = 5;

export function chapterRefsKey(bookSlug: string, chapter: number): string {
  return `${bookSlug}/${chapter}`;
}

function articleText(article: ProtestantArticle): string {
  const body = article.blocks.map((b) => (b.type === "ul" ? b.items.join(" ") : b.text)).join(" ");
  const faq = (article.faq ?? []).map((f) => `${f.q} ${f.a}`).join(" ");
  return `${article.title} ${body} ${faq}`;
}

/** Chapters an article quotes, most-cited first, as "bookSlug/chapter" keys. */
export function citedChapterKeys(article: ProtestantArticle): string[] {
  const counts = new Map<string, number>();
  SCRIPTURE_REFERENCE_REGEX.lastIndex = 0;
  for (const m of articleText(article).matchAll(SCRIPTURE_REFERENCE_REGEX)) {
    const slug = resolveBookSlug(m[1]);
    const chapter = parseInt(m[2], 10);
    if (!slug || !Number.isFinite(chapter) || chapter < 1 || chapter > BIBLE_BOOKS[slug].chapters) continue;
    const key = chapterRefsKey(slug, chapter);
    counts.set(key, (counts.get(key) ?? 0) + 1);
  }
  return [...counts.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])).map(([key]) => key);
}

/** Schema.org-ready list of the chapters an article quotes ("Salmo 23", /biblia/salmos/23/). */
export function citedChapters(article: ProtestantArticle): { name: string; path: string }[] {
  return citedChapterKeys(article).map((key) => {
    const [slug, ch] = key.split("/");
    const name = slug === "salmos" ? `Salmo ${ch}` : `${BIBLE_BOOKS[slug].name} ${ch}`;
    return { name, path: bibleChapterPath(slug, Number(ch)) };
  });
}

/**
 * Scans every article for Scripture references ("Juan 3:16", "Salmo 91") and indexes them by chapter.
 * Runs at build time (scripts/emit-article-catalog.mjs); the client only ships the resulting map.
 */
export function buildChapterArticleRefs(articles: ProtestantArticle[]): ChapterArticleRefsMap {
  const articleCounts = new Map<string, Map<string, number>>();
  const verseCounts = new Map<string, Map<number, number>>();

  for (const article of articles) {
    const id = `${article.pillar}/${article.slug}`;
    const text = articleText(article);
    SCRIPTURE_REFERENCE_REGEX.lastIndex = 0;
    for (const m of text.matchAll(SCRIPTURE_REFERENCE_REGEX)) {
      const slug = resolveBookSlug(m[1]);
      const chapter = parseInt(m[2], 10);
      if (!slug || !Number.isFinite(chapter) || chapter < 1 || chapter > BIBLE_BOOKS[slug].chapters) continue;
      const key = chapterRefsKey(slug, chapter);

      const perArticle = articleCounts.get(key) ?? new Map<string, number>();
      perArticle.set(id, (perArticle.get(id) ?? 0) + 1);
      articleCounts.set(key, perArticle);

      if (m[3]) {
        const verse = parseInt(m[3], 10);
        const perVerse = verseCounts.get(key) ?? new Map<number, number>();
        perVerse.set(verse, (perVerse.get(verse) ?? 0) + 1);
        verseCounts.set(key, perVerse);
      }
    }
  }

  const byCount = <T>(a: [T, number], b: [T, number]) => b[1] - a[1];
  const out: ChapterArticleRefsMap = {};
  for (const [key, perArticle] of [...articleCounts.entries()].sort(([a], [b]) => a.localeCompare(b))) {
    const entry: ChapterArticleRefs = {
      articles: [...perArticle.entries()]
        .sort((a, b) => byCount(a, b) || a[0].localeCompare(b[0]))
        .slice(0, MAX_ARTICLES_PER_CHAPTER)
        .map(([id]) => id),
    };
    const verses = verseCounts.get(key);
    if (verses?.size) {
      entry.verse = [...verses.entries()].sort((a, b) => byCount(a, b) || a[0] - b[0])[0][0];
    }
    out[key] = entry;
  }
  return out;
}
