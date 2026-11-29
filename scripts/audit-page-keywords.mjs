/**
 * Ensures every route has non-empty, site-unique meta keywords.
 * Run: npm run audit:keywords
 */
import { PROTESTANT_ARTICLES } from "../src/data/protestantArticles.ts";
import { assertUniqueArticleKeywords } from "../src/lib/assertUniqueArticleKeywords.ts";
import {
  assertUniquePageKeywords,
  findDuplicatePageKeywords,
  findMissingPageKeywords,
} from "../src/lib/assertUniquePageKeywords.ts";
import { collectAllPageKeywordEntries } from "../src/lib/sitePageKeywords.ts";

const entries = collectAllPageKeywordEntries();
const missing = findMissingPageKeywords(entries);
const dupes = findDuplicatePageKeywords(entries);

try {
  assertUniqueArticleKeywords(PROTESTANT_ARTICLES);
  assertUniquePageKeywords();
} catch (e) {
  console.error(e.message);
  process.exit(1);
}

const report = {
  ok: missing.length === 0 && dupes.length === 0,
  pageCount: entries.length,
  missingKeywords: missing.length,
  duplicateKeywordSets: dupes.length,
  duplicates: dupes.slice(0, 10),
  sample: {
    articles: PROTESTANT_ARTICLES.length,
    bibleChapters: entries.filter((e) => e.path.match(/^\/biblia\/[^/]+\/\d+$/)).length,
  },
};

console.log(JSON.stringify(report, null, 2));

if (!report.ok) {
  console.error("Keyword audit FAILED.");
  process.exit(1);
}

console.log("Keyword audit PASSED: unique meta keywords on every registered page.");
