/**
 * Editorial audit: duplicate prose, thin pages, Christian Living depth.
 * Bible pillar: list lines (verses) may repeat; paragraphs must still be unique.
 * Run: npm run audit:articles
 */
import { PROTESTANT_ARTICLES } from "../src/data/protestantArticles.ts";
import { countWordsInBlocks, computeReadMinutes } from "../src/lib/readMinutes.ts";
import {
  assertNoDuplicateBodies,
  findDuplicateBodyTexts,
} from "../src/lib/assertUniqueArticleBodies.ts";

const dupes = findDuplicateBodyTexts(PROTESTANT_ARTICLES);

const thin = PROTESTANT_ARTICLES.filter((a) => countWordsInBlocks(a.blocks) < 600);
const cl = PROTESTANT_ARTICLES.filter((a) => a.pillar === "christian-living");
const clAvgMin =
  cl.reduce((s, a) => s + computeReadMinutes(a.blocks), 0) / (cl.length || 1);

try {
  assertNoDuplicateBodies(PROTESTANT_ARTICLES);
} catch (e) {
  console.error("assertNoDuplicateBodies:", e.message);
  process.exit(1);
}

const report = {
  ok: dupes.length === 0,
  articleCount: PROTESTANT_ARTICLES.length,
  duplicateBlocks: dupes.length,
  duplicates: dupes.slice(0, 15),
  thinUnder600Words: thin.length,
  christianLivingAvgReadMin: Math.round(clAvgMin),
  christianLivingMinReadMin: Math.min(...cl.map((a) => computeReadMinutes(a.blocks))),
  policy: "bible pillar: unique paragraphs only; verse list lines may repeat across URLs",
};

console.log(JSON.stringify(report, null, 2));

if (dupes.length > 0) {
  console.error("Audit FAILED: duplicate editorial text across URLs.");
  process.exit(1);
}

console.log(
  "Audit PASSED: unique editorial prose site-wide (Bible verse lists exempt from list dedup)."
);
