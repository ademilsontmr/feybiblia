import type { ProtestantArticle } from "@/data/articleTypes";
import { articlePath } from "@/data/articleTypes";
import { normalizeKeywords } from "@/lib/keywordNormalize";

/** Each editorial article must have non-empty, unique meta keywords. */
export function assertUniqueArticleKeywords(articles: ProtestantArticle[]): void {
  const seen = new Map<string, string>();
  for (const a of articles) {
    const path = articlePath(a);
    const n = normalizeKeywords(a.keywords);
    if (!n) {
      throw new Error(`Empty keywords on article ${path}`);
    }
    const prior = seen.get(n);
    if (prior) {
      throw new Error(`Duplicate article keywords: ${path} matches ${prior}`);
    }
    seen.set(n, path);
  }
}
