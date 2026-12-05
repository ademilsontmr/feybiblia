/**
 * Checks src/data/chapterSummaries.ts against the RV1909 text: every key must be a real chapter and every
 * keyVerse must exist in it. Pass --print to list each key verse for editorial review.
 * Usage: npx tsx scripts/audit-chapter-summaries.mjs [--print]
 */
import fs from "fs";
import path from "path";
import zlib from "zlib";
import { CHAPTER_SUMMARIES } from "../src/data/chapterSummaries.ts";
import { BOOK_INTROS } from "../src/data/bookIntros.ts";
import { BIBLE_BOOK_ORDER } from "../src/data/bibleIndex.ts";

const bible = JSON.parse(
  zlib.gunzipSync(fs.readFileSync(path.join(process.cwd(), "data/rv1909-bible-chapters.json.gz"))).toString("utf8")
);
const print = process.argv.includes("--print");
const errors = [];
for (const [key, { summary, keyVerse, quote }] of Object.entries(CHAPTER_SUMMARIES)) {
  const chapter = bible[key];
  if (!chapter) {
    errors.push(`${key}: no such chapter`);
    continue;
  }
  const verse = chapter.verses.find((v) => v.verse === keyVerse);
  if (!verse) errors.push(`${key}: keyVerse ${keyVerse} not in chapter (${chapter.verses.length} verses)`);
  if (verse && quote && !verse.text.replace(/\s+/g, " ").includes(quote))
    errors.push(`${key}: quote is not part of verse ${keyVerse}`);
  if (summary.length < 120 || summary.length > 520) errors.push(`${key}: summary length ${summary.length} (want 120–520)`);
  if (print && verse) console.log(`${key}:${keyVerse}  ${quote ?? verse.text.replace(/\s+/g, " ")}`);
}
for (const slug of BIBLE_BOOK_ORDER) {
  const intro = BOOK_INTROS[slug];
  if (!intro) {
    errors.push(`book ${slug}: missing intro`);
    continue;
  }
  const [ch, vs] = intro.keyVerse.split(":").map(Number);
  const verse = bible[`${slug}/${ch}`]?.verses.find((v) => v.verse === vs);
  if (!verse) errors.push(`book ${slug}: keyVerse ${intro.keyVerse} not found`);
  else if (intro.quote && !verse.text.replace(/\s+/g, " ").includes(intro.quote))
    errors.push(`book ${slug}: quote is not part of ${intro.keyVerse}`);
  if (intro.theme.length > 70) errors.push(`book ${slug}: theme ${intro.theme.length} chars (max 70)`);
  if (intro.intro.length < 150 || intro.intro.length > 520) errors.push(`book ${slug}: intro length ${intro.intro.length}`);
  if (print && verse) console.log(`${slug} ${intro.keyVerse}  ${verse.text.replace(/\s+/g, " ")}`);
}
for (const slug of Object.keys(BOOK_INTROS)) if (!BIBLE_BOOK_ORDER.includes(slug)) errors.push(`book ${slug}: unknown slug`);
if (errors.length) {
  for (const e of errors) console.error(e);
  console.error(`Chapter summaries audit FAILED (${errors.length} problems).`);
  process.exit(1);
}
console.log(
  `Chapter summaries audit passed: ${Object.keys(CHAPTER_SUMMARIES).length} chapters, ${Object.keys(BOOK_INTROS).length} book intros.`
);
