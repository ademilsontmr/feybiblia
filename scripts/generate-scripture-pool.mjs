/**
 * Builds 365 unique daily/random verses (one slot per calendar day).
 * Text from bible-api.com (WEB). Run: npm run generate:scripture-pool
 */
import fs from "fs";
import path from "path";
import { listBibleBooks } from "../src/lib/bibleBooks.ts";
import { BIBLE_TRANSLATION_LABEL } from "../src/data/bibleIndex.ts";

const DAYS = 365;
const OUT = path.resolve(process.cwd(), "src/data/scriptureVerses.ts");
const DELAY_MS = 450;

function flatChapters() {
  const out = [];
  for (const book of listBibleBooks()) {
    for (let chapter = 1; chapter <= book.chapters; chapter++) {
      out.push({ book: book.name, chapter });
      if (out.length >= DAYS) return out;
    }
  }
  return out;
}

function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

async function fetchChapterFallback(book, chapter) {
  const ref = encodeURIComponent(`${book} ${chapter}`);
  const url = `https://bible-api.com/${ref}?translation=web`;
  for (let attempt = 0; attempt < 8; attempt++) {
    const res = await fetch(url);
    if (res.status === 429) {
      await sleep(2000 * (attempt + 1));
      continue;
    }
    if (!res.ok) throw new Error(`HTTP ${res.status} for chapter ${book} ${chapter}`);
    const data = await res.json();
    const first = data.verses?.[0];
    if (!first?.text) throw new Error(`No verses in ${book} ${chapter}`);
    return {
      reference: `${book} ${chapter}:${first.verse}`,
      text: first.text.trim(),
      translation: BIBLE_TRANSLATION_LABEL,
    };
  }
  throw new Error(`Rate limited: chapter ${book} ${chapter}`);
}

async function fetchVerseWithFallback(book, chapter, preferVerse) {
  const tries = [...new Set([preferVerse, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10])];
  for (const v of tries) {
    try {
      return await fetchVerse(book, chapter, v);
    } catch (e) {
      if (String(e).includes("404")) continue;
      throw e;
    }
  }
  return fetchChapterFallback(book, chapter);
}

async function fetchVerse(book, chapter, verse) {
  const ref = encodeURIComponent(`${book} ${chapter}:${verse}`);
  const url = `https://bible-api.com/${ref}?translation=web`;
  for (let attempt = 0; attempt < 8; attempt++) {
    const res = await fetch(url);
    if (res.status === 429) {
      await sleep(2000 * (attempt + 1));
      continue;
    }
    if (!res.ok) throw new Error(`HTTP ${res.status} for ${book} ${chapter}:${verse}`);
    const data = await res.json();
    const text = (data.text ?? data.verses?.[0]?.text ?? "").trim();
    if (!text) throw new Error(`Empty text for ${book} ${chapter}:${verse}`);
    return {
      reference: data.reference ?? `${book} ${chapter}:${verse}`,
      text,
      translation: BIBLE_TRANSLATION_LABEL,
    };
  }
  throw new Error(`Rate limited: ${book} ${chapter}:${verse}`);
}

function escapeString(s) {
  return s.replace(/\\/g, "\\\\").replace(/"/g, '\\"').replace(/\n/g, " ");
}

function writeFile(verses) {
  const body = verses
    .map(
      (v) => `  {
    reference: "${escapeString(v.reference)}",
    text: "${escapeString(v.text)}",
    translation: "${escapeString(v.translation)}",
  }`
    )
    .join(",\n");

  const file = `/** One verse per day of year (${DAYS}) — regenerate: npm run generate:scripture-pool */
export type ScriptureVerse = {
  reference: string;
  text: string;
  translation: string;
};

export const SCRIPTURE_VERSE_DAY_COUNT = ${DAYS} as const;

export const SCRIPTURE_VERSES: ScriptureVerse[] = [
${body},
];

/** Same calendar day → same verse; 365 entries → no repeat within a non-leap year. */
export function getDailyVerse(date = new Date()): ScriptureVerse {
  const start = new Date(date.getFullYear(), 0, 0);
  const diff = date.getTime() - start.getTime();
  const dayOfYear = Math.floor(diff / (1000 * 60 * 60 * 24));
  return SCRIPTURE_VERSES[dayOfYear % SCRIPTURE_VERSES.length];
}

export function getRandomVerse(seed?: number): ScriptureVerse {
  const index = seed ?? Math.floor(Math.random() * SCRIPTURE_VERSES.length);
  return SCRIPTURE_VERSES[index % SCRIPTURE_VERSES.length];
}
`;

  fs.writeFileSync(OUT, file, "utf8");
}

async function main() {
  const chapters = flatChapters();
  if (chapters.length < DAYS) {
    throw new Error(`Canon has only ${chapters.length} chapters; need ${DAYS}.`);
  }

  const verses = [];
  for (let day = 0; day < DAYS; day++) {
    const { book, chapter } = chapters[day];
    const preferVerse = (day % 6) + 1;
    const entry = await fetchVerseWithFallback(book, chapter, preferVerse);
    verses.push(entry);
    if (day % 10 === 9) writeFile(verses);
    process.stderr.write(`\r${day + 1}/${DAYS} ${entry.reference}`.padEnd(64));
    await sleep(DELAY_MS);
  }
  process.stderr.write("\n");
  writeFile(verses);
  console.log(`Wrote ${verses.length} verses to ${OUT}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
