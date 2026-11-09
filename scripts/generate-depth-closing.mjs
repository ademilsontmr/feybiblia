/** One-off helper — outputs closing blocks; run manually if needed. */
import { PROTESTANT_ARTICLES } from "../src/data/protestantArticles.ts";
import { countWordsInBlocks } from "../src/lib/readMinutes.ts";

const thin = PROTESTANT_ARTICLES.filter((a) => countWordsInBlocks(a.blocks) < 600);
console.log(
  thin.map((a) => `${a.slug} ${countWordsInBlocks(a.blocks)}`).join("\n")
);
