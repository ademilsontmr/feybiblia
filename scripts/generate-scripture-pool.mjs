/**
 * Builds 365 unique daily/random verses (one slot per calendar day) from the curated references in
 * scripts/data/daily-verse-refs.mjs. Text from data/rv1909-bible-chapters.json.gz (Reina-Valera 1909).
 * Run: npm run generate:scripture-pool
 */
import fs from "fs";
import path from "path";
import zlib from "zlib";
import { listBibleBooks } from "../src/lib/bibleBooks.ts";
import { BIBLE_TRANSLATION_LABEL } from "../src/data/bibleIndex.ts";
import { FIXED_DATES, GROUPS } from "./data/daily-verse-refs.mjs";

const DAYS = 365;
const OUT = path.resolve(process.cwd(), "src/data/scriptureVerses.ts");
const BIBLE = JSON.parse(
  zlib.gunzipSync(fs.readFileSync(path.resolve(process.cwd(), "data/rv1909-bible-chapters.json.gz"))).toString("utf8")
);

/** Verses longer than this are flagged: the daily verse should read as a short text. */
const MAX_CHARS = 230;
/** Calendar layout of a non-leap year; Feb 29 shows Mar 1's verse. */
const LAYOUT_YEAR = 2027;

const BOOKS = new Map(listBibleBooks().map((b) => [b.name, b]));

function resolve(ref) {
  const m = ref.match(/^(.+?) (\d+):(\d+)$/);
  const book = m && BOOKS.get(m[1]);
  if (!book) throw new Error(`Unknown book or bad reference: ${ref}`);
  const v = BIBLE[`${book.slug}/${m[2]}`]?.verses.find((x) => x.verse === Number(m[3]));
  if (!v) throw new Error(`Verse not found in RV1909: ${ref}`);
  let text = v.text.replace(/\s+/g, " ").trim();
  // RV1909 keeps a psalm's title inside verse 1 ("Al Músico principal: Salmo de David. …"): quote only the psalm.
  if (book.slug === "salmos" && v.verse === 1) {
    const title = text.match(/^(?:Al Músico principal|Salmo|Cántico|Masquil|Mictam|Oración)[^.]*\.\s+/);
    if (title) text = text.slice(title[0].length).replace(/^¡?\p{Ll}/u, (c) => c.toUpperCase());
  }
  return { reference: ref, text, translation: BIBLE_TRANSLATION_LABEL };
}

function dayIndex(mmdd) {
  const [mm, dd] = mmdd.split("-").map(Number);
  return Math.round((Date.UTC(LAYOUT_YEAR, mm - 1, dd) - Date.UTC(LAYOUT_YEAR, 0, 1)) / 86400000);
}

function buildYear() {
  const slots = new Array(DAYS).fill(null);
  const used = new Set();
  for (const [mmdd, ref] of Object.entries(FIXED_DATES)) {
    if (used.has(ref)) throw new Error(`Duplicate fixed reference: ${ref}`);
    slots[dayIndex(mmdd)] = ref;
    used.add(ref);
  }
  // Round-robin over the groups so consecutive days come from different parts of the Bible.
  const queues = Object.values(GROUPS).map((g) => g.filter((r) => !used.has(r)));
  const order = [];
  while (queues.some((q) => q.length)) {
    for (const q of queues) {
      const ref = q.shift();
      if (ref && !used.has(ref)) {
        order.push(ref);
        used.add(ref);
      }
    }
  }
  const free = slots.filter((x) => x === null).length;
  if (order.length < free) throw new Error(`Need ${free} references for the free days, have ${order.length}.`);
  if (order.length > free) console.log(`Note: ${order.length - free} curated references unused (list has spares).`);
  let k = 0;
  for (let i = 0; i < DAYS; i++) if (slots[i] === null) slots[i] = order[k++];
  return slots.map(resolve);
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

  const file = `/** Un versículo por día del año (${DAYS}), de scripts/data/daily-verse-refs.mjs — regenerar: npm run generate:scripture-pool */
export type ScriptureVerse = {
  reference: string;
  text: string;
  translation: string;
};

export const SCRIPTURE_VERSE_DAY_COUNT = ${DAYS} as const;

export const SCRIPTURE_VERSES: ScriptureVerse[] = [
${body},
];

/**
 * Mismo día del calendario → mismo versículo, sin repetir en el año. La posición sigue el calendario de un
 * año no bisiesto (índice 0 = 1 de enero; el 29 de febrero muestra el del 1 de marzo).
 */
export function getDailyVerse(date = new Date()): ScriptureVerse {
  const day = Date.UTC(${LAYOUT_YEAR}, date.getMonth(), date.getDate());
  const index = Math.round((day - Date.UTC(${LAYOUT_YEAR}, 0, 1)) / 86400000);
  return SCRIPTURE_VERSES[index % SCRIPTURE_VERSES.length];
}

export function getRandomVerse(seed?: number): ScriptureVerse {
  const index = seed ?? Math.floor(Math.random() * SCRIPTURE_VERSES.length);
  return SCRIPTURE_VERSES[index % SCRIPTURE_VERSES.length];
}
`;

  fs.writeFileSync(OUT, file, "utf8");
}

function main() {
  const verses = buildYear();
  const long = verses.filter((v) => v.text.length > MAX_CHARS);
  for (const v of long) console.warn(`Long (${v.text.length} chars): ${v.reference}`);
  writeFile(verses);
  console.log(`Wrote ${verses.length} verses to ${OUT} (${long.length} over ${MAX_CHARS} chars).`);
}

main();
