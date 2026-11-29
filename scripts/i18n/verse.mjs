/**
 * Look up Reina-Valera 1909 text (as shipped on the site).
 * Usage: node scripts/i18n/verse.mjs "Juan 3:16" "Salmos 23:1-4" "Romanos 8"
 * Book names must be the Spanish names from src/data/bibleIndex.ts (accents optional, "Salmo" ok).
 */
import fs from "fs";
import path from "path";
import zlib from "zlib";

const root = process.cwd();
const bible = JSON.parse(
  zlib.gunzipSync(fs.readFileSync(path.join(root, "data/rv1909-bible-chapters.json.gz"))).toString("utf8")
);
const index = fs.readFileSync(path.join(root, "src/data/bibleIndex.ts"), "utf8");
const strip = (s) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
const books = new Map();
for (const m of index.matchAll(/"slug": "([^"]+)",\s*"name": "([^"]+)"/g)) books.set(strip(m[2]), m[1]);
books.set("salmo", "salmos");

for (const ref of process.argv.slice(2)) {
  const m = ref.trim().match(/^(.+?)\s+(\d+)(?::(\d+)(?:\s*[-–]\s*(\d+))?)?$/);
  const slug = m && books.get(strip(m[1]));
  const ch = slug && bible[`${slug}/${m[2]}`];
  if (!ch) {
    console.log(`${ref}: NOT FOUND`);
    continue;
  }
  const from = m[3] ? +m[3] : 1;
  const to = m[4] ? +m[4] : m[3] ? +m[3] : Infinity;
  const verses = ch.verses.filter((v) => v.verse >= from && v.verse <= to);
  console.log(`${ref} (RV1909):`);
  for (const v of verses) console.log(`  ${v.verse} ${v.text.replace(/\n/g, " / ")}`);
}
