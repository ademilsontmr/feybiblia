import { BIBLE_TRANSLATION_LABEL } from "@/data/bibleIndex";

export type BibleVerse = {
  verse: number;
  text: string;
};

export type BibleChapterResponse = {
  reference: string;
  verses: BibleVerse[];
  translation: string;
};

/**
 * Fetches a full chapter from bible-api.com (public domain WEB translation).
 */
export async function fetchBibleChapter(bookName: string, chapter: number): Promise<BibleChapterResponse> {
  const ref = encodeURIComponent(`${bookName} ${chapter}`);
  const url = `https://bible-api.com/${ref}?translation=web`;
  const res = await fetch(url);
  if (!res.ok) {
    throw new Error(`Could not load ${bookName} ${chapter}.`);
  }
  const data = (await res.json()) as {
    reference: string;
    verses: { verse: number; text: string }[];
  };
  return {
    reference: data.reference,
    verses: data.verses.map((v) => ({ verse: v.verse, text: v.text.trim() })),
    translation: BIBLE_TRANSLATION_LABEL,
  };
}
