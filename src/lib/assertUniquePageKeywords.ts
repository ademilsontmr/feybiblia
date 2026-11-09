import { normalizeKeywords } from "@/lib/keywordNormalize";
import {
  collectAllPageKeywordEntries,
  type PageKeywordEntry,
} from "@/lib/sitePageKeywords";

export type KeywordDuplicate = {
  keywordsPreview: string;
  first: string;
  second: string;
};

export function findDuplicatePageKeywords(entries: PageKeywordEntry[]): KeywordDuplicate[] {
  const seen = new Map<string, string>();
  const dupes: KeywordDuplicate[] = [];

  for (const { path, keywords } of entries) {
    const n = normalizeKeywords(keywords);
    if (!n) continue;
    const prior = seen.get(n);
    if (prior && prior !== path) {
      dupes.push({
        keywordsPreview: keywords.slice(0, 96),
        first: prior,
        second: path,
      });
    } else {
      seen.set(n, path);
    }
  }
  return dupes;
}

export function findMissingPageKeywords(entries: PageKeywordEntry[]): string[] {
  return entries.filter((e) => !normalizeKeywords(e.keywords)).map((e) => e.path);
}

export function assertUniquePageKeywords(): void {
  const entries = collectAllPageKeywordEntries();
  const missing = findMissingPageKeywords(entries);
  if (missing.length) {
    throw new Error(`Pages with empty keywords: ${missing.slice(0, 5).join(", ")}${missing.length > 5 ? "…" : ""}`);
  }

  const dupes = findDuplicatePageKeywords(entries);
  if (!dupes.length) return;

  const d = dupes[0];
  throw new Error(
    `Duplicate page keywords: ${d.second} matches ${d.first} → "${d.keywordsPreview}…"`
  );
}
