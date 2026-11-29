import { BIBLE_BOOKS, BIBLE_BOOK_ORDER, type BibleBookMeta } from "@/data/bibleIndex";

export function isBibleBookSlug(slug: string | undefined): slug is string {
  return Boolean(slug && slug in BIBLE_BOOKS);
}

export function getBibleBook(slug: string): BibleBookMeta | undefined {
  return BIBLE_BOOKS[slug];
}

export function listBibleBooks(): BibleBookMeta[] {
  return BIBLE_BOOK_ORDER.map((slug) => BIBLE_BOOKS[slug]).filter(Boolean);
}

export function testamentLabel(testament: BibleBookMeta["testament"]): string {
  return testament === "old" ? "Antiguo Testamento" : "Nuevo Testamento";
}

export function totalBibleChapters(): number {
  return listBibleBooks().reduce((sum, book) => sum + book.chapters, 0);
}
