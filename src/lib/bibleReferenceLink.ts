import { BIBLE_BOOKS, BIBLE_BOOK_ORDER } from "@/data/bibleIndex";
import { linkTo } from "@/lib/site";

const BOOK_NAME_TO_SLUG: Map<string, string> = new Map();

const stripAccents = (s: string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "");

for (const slug of BIBLE_BOOK_ORDER) {
  const name = BIBLE_BOOKS[slug].name.toLowerCase();
  BOOK_NAME_TO_SLUG.set(name, slug);
  BOOK_NAME_TO_SLUG.set(stripAccents(name), slug);
}
BOOK_NAME_TO_SLUG.set("salmo", "salmos");
BOOK_NAME_TO_SLUG.set("cantar de los cantares", "cantares");

function escapeRegExp(s: string): string {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

const BOOK_ALTS = [
  ...BIBLE_BOOK_ORDER.map((slug) => escapeRegExp(BIBLE_BOOKS[slug].name)),
  ...BIBLE_BOOK_ORDER.map((slug) => BIBLE_BOOKS[slug].name)
    .filter((name) => stripAccents(name) !== name)
    .map((name) => escapeRegExp(stripAccents(name))),
  "Cantar de los Cantares",
  "Salmos?",
]
  .sort((a, b) => b.length - a.length)
  .join("|");

export const SCRIPTURE_REFERENCE_REGEX = new RegExp(
  `(?<![\\p{L}\\d])((?:[123]\\s+)?(?:${BOOK_ALTS}))\\s+(\\d{1,3})(?::(\\d{1,3}))?(?:\\s*[-–]\\s*\\d{1,3})?`,
  "giu"
);

export function resolveBookSlug(bookPart: string): string | null {
  const key = bookPart.trim().replace(/\s+/g, " ").toLowerCase();
  return BOOK_NAME_TO_SLUG.get(key) ?? null;
}

export function scriptureReferenceToPath(bookPart: string, chapter: string): string | null {
  const slug = resolveBookSlug(bookPart);
  const chapterNum = parseInt(chapter, 10);
  if (!slug || !Number.isFinite(chapterNum)) return null;
  const max = BIBLE_BOOKS[slug]?.chapters;
  if (!max || chapterNum < 1 || chapterNum > max) return null;
  return linkTo(`/biblia/${slug}/${chapterNum}`);
}

export type ParsedScriptureReference = {
  chapterPath: string;
  bookName: string;
  chapter: number;
};

/** Parse a citation like "John 3:16" or "Romans 15:13" into a chapter reader URL. */
export function parseScriptureReference(reference: string): ParsedScriptureReference | null {
  const trimmed = reference.trim();
  SCRIPTURE_REFERENCE_REGEX.lastIndex = 0;
  const match = SCRIPTURE_REFERENCE_REGEX.exec(trimmed);
  if (!match) return null;

  const [, bookPart, chapterStr] = match;
  const chapterPath = scriptureReferenceToPath(bookPart, chapterStr);
  const slug = resolveBookSlug(bookPart);
  const chapter = parseInt(chapterStr, 10);
  if (!chapterPath || !slug || !Number.isFinite(chapter)) return null;

  return {
    chapterPath,
    bookName: BIBLE_BOOKS[slug].name,
    chapter,
  };
}

export function bibleBookPath(bookSlug: string): string {
  return linkTo(`/biblia/${bookSlug}`);
}

export function bibleChapterPath(bookSlug: string, chapter: number): string {
  return linkTo(`/biblia/${bookSlug}/${chapter}`);
}

export function isBiblePath(path: string): boolean {
  const parts = path.split("/").filter(Boolean);
  return parts[0] === "biblia" && parts.length >= 2 && parts[1] !== "";
}
