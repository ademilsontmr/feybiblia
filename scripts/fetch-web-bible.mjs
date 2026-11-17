/**
 * Downloads the public-domain World English Bible (WEB) into data/web-bible-chapters.json
 * so Cloudflare Pages prerender does not depend on jsDelivr (which returns 403 in CI).
 *
 * Source: https://github.com/wldeh/bible-api (en-web)
 * Run: npx tsx scripts/fetch-web-bible.mjs
 */
import fs from "fs";
import path from "path";
import zlib from "zlib";
import { listBibleBooks } from "../src/lib/bibleBooks.ts";
import { BIBLE_TRANSLATION_LABEL } from "../src/data/bibleIndex.ts";

const root = process.cwd();
const outPath = path.join(root, "data/web-bible-chapters.json");
const outGzPath = `${outPath}.gz`;
const CONCURRENCY = 6;
const FETCH_RETRIES = 6;
const RETRY_BASE_MS = 500;

function cdnBookId(slug) {
  return slug.replace(/-/g, "");
}

function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

function parseChapter(json, book, chapter) {
  const verses = (json.data ?? json.verses ?? []).map((v) => ({
    verse: Number(v.verse),
    text: String(v.text).trim(),
  }));
  if (!verses.length) throw new Error(`Empty chapter ${book.name} ${chapter}`);
  return {
    reference: json.reference || `${book.name} ${chapter}`,
    verses,
    translation: BIBLE_TRANSLATION_LABEL,
  };
}

async function fetchChapter(book, chapter) {
  const id = cdnBookId(book.slug);
  const urls = [
    `https://raw.githubusercontent.com/wldeh/bible-api/main/bibles/en-web/books/${id}/chapters/${chapter}.json`,
    `https://bible-api.com/${encodeURIComponent(`${book.name} ${chapter}`)}?translation=web`,
  ];
  let lastErr;
  for (const url of urls) {
    for (let attempt = 0; attempt < FETCH_RETRIES; attempt++) {
      try {
        if (attempt > 0) await sleep(RETRY_BASE_MS * 2 ** (attempt - 1));
        const res = await fetch(url, {
          headers: { "User-Agent": "FaithAndBiblePrerender/1.0 (WEB public domain)" },
        });
        if (res.status === 403 || res.status === 429) {
          lastErr = new Error(`${url} ${res.status}`);
          await sleep(1500 * (attempt + 1));
          continue;
        }
        if (!res.ok) throw new Error(`${url} ${res.status}`);
        return parseChapter(await res.json(), book, chapter);
      } catch (e) {
        lastErr = e;
      }
    }
  }
  throw lastErr;
}

async function mapPool(items, fn, limit) {
  const results = [];
  let i = 0;
  async function worker() {
    while (i < items.length) {
      const idx = i++;
      results[idx] = await fn(items[idx]);
    }
  }
  await Promise.all(Array.from({ length: Math.min(limit, items.length) }, () => worker()));
  return results;
}

const jobs = [];
for (const book of listBibleBooks()) {
  for (let c = 1; c <= book.chapters; c++) {
    jobs.push({ book, chapter: c });
  }
}

console.log(`Fetching ${jobs.length} WEB chapters…`);
const bible = {};
let done = 0;
const failures = [];

await mapPool(
  jobs,
  async ({ book, chapter }) => {
    const key = `${book.slug}/${chapter}`;
    try {
      bible[key] = await fetchChapter(book, chapter);
      done++;
      if (done % 100 === 0) console.log(`  …${done}/${jobs.length}`);
    } catch (e) {
      failures.push({ key, error: e.message });
      console.error(`Failed ${key}:`, e.message);
    }
  },
  CONCURRENCY
);

if (failures.length) {
  console.log(`Retrying ${failures.length} failed chapters serially…`);
  for (const { key } of failures) {
    const [slug, ch] = key.split("/");
    const book = listBibleBooks().find((b) => b.slug === slug);
    const chapter = Number(ch);
    bible[key] = await fetchChapter(book, chapter);
    done++;
  }
}

if (done !== jobs.length) {
  console.error(`Incomplete: ${done}/${jobs.length}`);
  process.exit(1);
}

fs.mkdirSync(path.dirname(outPath), { recursive: true });
const payload = JSON.stringify(bible);
fs.writeFileSync(outPath, payload);
fs.writeFileSync(outGzPath, zlib.gzipSync(payload));
const mb = (fs.statSync(outGzPath).size / (1024 * 1024)).toFixed(2);
console.log(`Wrote ${outGzPath} (${done} chapters, ${mb} MB gzipped)`);
