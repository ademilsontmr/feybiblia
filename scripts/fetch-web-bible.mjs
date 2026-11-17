/**
 * Builds data/web-bible-chapters.json.gz — the single source of WEB Scripture text for
 * prerendered chapter HTML and the /bible-data/ JSON the chapter page reads in the browser.
 *
 * Source: https://github.com/TehShrike/world-english-bible (public-domain WEB, poetry lines intact).
 * Run: npm run fetch:web-bible
 */
import fs from "fs";
import path from "path";
import zlib from "zlib";
import { listBibleBooks } from "../src/lib/bibleBooks.ts";
import { BIBLE_TRANSLATION_LABEL } from "../src/data/bibleIndex.ts";
import { validateWebBible } from "./lib/validate-web-bible.mjs";

const root = process.cwd();
const outPath = path.join(root, "data/web-bible-chapters.json");
const outGzPath = `${outPath}.gz`;
const SOURCE_BASE = "https://raw.githubusercontent.com/TehShrike/world-english-bible/master/json";
const FETCH_RETRIES = 4;

function sourceFileId(slug) {
  return slug.replace(/-/g, "");
}

async function fetchBook(book) {
  const url = `${SOURCE_BASE}/${sourceFileId(book.slug)}.json`;
  let lastErr;
  for (let attempt = 0; attempt < FETCH_RETRIES; attempt++) {
    try {
      if (attempt > 0) await new Promise((r) => setTimeout(r, 800 * attempt));
      const res = await fetch(url);
      if (!res.ok) throw new Error(`HTTP ${res.status} ${url}`);
      return await res.json();
    } catch (e) {
      lastErr = e;
    }
  }
  throw lastErr;
}

/**
 * Poetry keeps one line per `line text` segment; prose segments join with a space.
 * Verses the WEB omits on textual grounds (e.g. Acts 8:37) arrive as blank segments and are recorded in `omitted`.
 */
function bookToChapters(book, items, omitted) {
  const segments = new Map();
  for (const item of items) {
    if (item.type !== "paragraph text" && item.type !== "line text") continue;
    const value = String(item.value).replace(/\s+/g, " ").trim();
    if (!value) {
      omitted.add(`${book.slug}/${item.chapterNumber}:${item.verseNumber}`);
      continue;
    }
    const key = `${item.chapterNumber}:${item.verseNumber}`;
    if (!segments.has(key)) segments.set(key, []);
    segments.get(key).push({ poetry: item.type === "line text", value });
  }

  const chapters = {};
  for (const [key, parts] of segments) {
    const [chapter, verse] = key.split(":").map(Number);
    let text = parts[0].value;
    for (let i = 1; i < parts.length; i++) {
      const lineBreak = parts[i].poetry || parts[i - 1].poetry;
      text += (lineBreak ? "\n" : " ") + parts[i].value;
    }
    const chapterKey = `${book.slug}/${chapter}`;
    chapters[chapterKey] ??= { reference: `${book.name} ${chapter}`, verses: [], translation: BIBLE_TRANSLATION_LABEL };
    chapters[chapterKey].verses.push({ verse, text });
  }
  for (const chapter of Object.values(chapters)) {
    chapter.verses.sort((a, b) => a.verse - b.verse);
  }
  return chapters;
}

const bible = {};
const omitted = new Set();
for (const book of listBibleBooks()) {
  const items = await fetchBook(book);
  Object.assign(bible, bookToChapters(book, items, omitted));
  process.stdout.write(".");
}
process.stdout.write("\n");

for (const key of omitted) {
  const [chapterKey, verse] = key.split(":");
  if (bible[chapterKey]?.verses.some((v) => v.verse === Number(verse))) omitted.delete(key);
}
for (const key of omitted) {
  const [chapterKey, verse] = key.split(":");
  bible[chapterKey].omittedVerses = [...(bible[chapterKey].omittedVerses ?? []), Number(verse)].sort((a, b) => a - b);
}
console.log(`Textual omissions kept as gaps: ${[...omitted].sort().join(", ") || "none"}`);

const { chapters, verses } = validateWebBible(bible);

fs.mkdirSync(path.dirname(outPath), { recursive: true });
const payload = JSON.stringify(bible);
fs.writeFileSync(outPath, payload);
fs.writeFileSync(outGzPath, zlib.gzipSync(payload));
const mb = (fs.statSync(outGzPath).size / (1024 * 1024)).toFixed(2);
console.log(`Wrote ${path.relative(root, outGzPath)} (${chapters} chapters, ${verses} verses, ${mb} MB gzipped)`);
