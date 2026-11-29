import type { BibleBookMeta } from "@/data/bibleIndex";

export type BibleVerse = {
  verse: number;
  /** Poetry lines are separated by "\n". */
  text: string;
};

export type BibleChapterResponse = {
  reference: string;
  verses: BibleVerse[];
  translation: string;
};

/** Same Reina-Valera 1909 text the prerendered chapter HTML was built from (emitted at build time). */
async function fetchFromSite(book: BibleBookMeta, chapter: number): Promise<BibleChapterResponse> {
  const res = await fetch(`/bible-data/rv1909/${book.slug}/${chapter}.json`);
  if (!res.ok || !res.headers.get("content-type")?.includes("json")) {
    throw new Error(`No local chapter ${book.slug}/${chapter}`);
  }
  return (await res.json()) as BibleChapterResponse;
}

/** Loads a chapter of the public-domain Reina-Valera 1909 from this site (/bible-data/, emitted at build; served by Vite in dev). */
export async function fetchBibleChapter(book: BibleBookMeta, chapter: number): Promise<BibleChapterResponse> {
  return fetchFromSite(book, chapter);
}
