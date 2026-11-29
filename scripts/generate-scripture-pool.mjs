/**
 * Builds 365 unique daily/random verses (one slot per calendar day).
 * Text from data/rv1909-bible-chapters.json.gz (Reina-Valera 1909). Run: npm run generate:scripture-pool
 */
import fs from "fs";
import path from "path";
import zlib from "zlib";
import { listBibleBooks } from "../src/lib/bibleBooks.ts";
import { BIBLE_TRANSLATION_LABEL } from "../src/data/bibleIndex.ts";

const DAYS = 365;
const OUT = path.resolve(process.cwd(), "src/data/scriptureVerses.ts");
const BIBLE = JSON.parse(
  zlib.gunzipSync(fs.readFileSync(path.resolve(process.cwd(), "data/rv1909-bible-chapters.json.gz"))).toString("utf8")
);

function flatChapters() {
  const out = [];
  for (const book of listBibleBooks()) {
    for (let chapter = 1; chapter <= book.chapters; chapter++) {
      out.push({ book, chapter });
      if (out.length >= DAYS) return out;
    }
  }
  return out;
}

function pickVerse(book, chapter, preferVerse) {
  const verses = BIBLE[`${book.slug}/${chapter}`]?.verses ?? [];
  const v = verses.find((x) => x.verse === preferVerse) ?? verses[0];
  if (!v) throw new Error(`No verses in ${book.name} ${chapter}`);
  return { reference: `${book.name} ${chapter}:${v.verse}`, text: v.text.replace(/\n/g, " "), translation: BIBLE_TRANSLATION_LABEL };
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

  const file = `/** Un versículo por día del año (${DAYS}) — regenerar: npm run generate:scripture-pool */
export type ScriptureVerse = {
  reference: string;
  text: string;
  translation: string;
};

export const SCRIPTURE_VERSE_DAY_COUNT = ${DAYS} as const;

export const SCRIPTURE_VERSES: ScriptureVerse[] = [
${body},
];

/** Mismo día del calendario → mismo versículo; 365 entradas → sin repetir en un año no bisiesto. */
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

function main() {
  const chapters = flatChapters();
  if (chapters.length < DAYS) throw new Error(`Canon has only ${chapters.length} chapters; need ${DAYS}.`);
  const verses = chapters.map(({ book, chapter }, day) => pickVerse(book, chapter, (day % 6) + 1));
  writeFile(verses);
  console.log(`Wrote ${verses.length} verses to ${OUT}`);
}

main();
