/**
 * Post-build static HTML for crawlers: articles, pillar hubs, Bible chapters.
 * Writes dist/<route>/index.html with meta + visible body inside #root.
 */
import fs from "fs";
import path from "path";
import { PROTESTANT_ARTICLES } from "../src/data/protestantArticles.ts";
import { listBibleBooks } from "../src/lib/bibleBooks.ts";
import { BIBLE_TRANSLATION_LABEL } from "../src/data/bibleIndex.ts";
import { PILLARS } from "../src/lib/pillars.ts";
import { applyHeadToTemplate } from "../src/prerender/head.ts";
import {
  prerenderArticle,
  prerenderBibleChapter,
  prerenderBibleVerseDiscoveryPages,
  prerenderPillarHub,
} from "../src/prerender/pages.ts";

const root = process.cwd();
const distDir = path.join(root, "dist");
const templatePath = path.join(distDir, "index.html");
const cacheDir = path.join(root, "scripts/.cache/bible-chapters");

const CONCURRENCY = 16;
const FETCH_RETRIES = 4;
const RETRY_BASE_MS = 400;

function cdnBookId(slug) {
  return slug.replace(/-/g, "");
}

async function fetchChapterFromCdn(book, chapter) {
  const id = cdnBookId(book.slug);
  const url = `https://cdn.jsdelivr.net/gh/wldeh/bible-api@main/bibles/en-web/books/${id}/chapters/${chapter}.json`;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`CDN ${res.status} ${book.name} ${chapter}`);
  const json = await res.json();
  const verses = (json.data ?? []).map((v) => ({
    verse: Number(v.verse),
    text: String(v.text).trim(),
  }));
  if (!verses.length) throw new Error(`Empty chapter ${book.name} ${chapter}`);
  return {
    reference: `${book.name} ${chapter}`,
    verses,
    translation: BIBLE_TRANSLATION_LABEL,
  };
}

if (!fs.existsSync(templatePath)) {
  console.error("Run vite build first — dist/index.html missing.");
  process.exit(1);
}

const template = fs.readFileSync(templatePath, "utf8");

function routeToFile(routePath) {
  if (routePath === "/") return path.join(distDir, "index.html");
  const clean = routePath.replace(/^\//, "").replace(/\/$/, "");
  return path.join(distDir, clean, "index.html");
}

function writePrerendered(routePath, head, bodyHtml) {
  let html = applyHeadToTemplate(template, head);
  if (!html.includes('<div id="root"></div>') && html.includes('<div id="root">')) {
    html = html.replace(/<div id="root">[\s\S]*?<\/div>\s*<script/, `<div id="root">${bodyHtml}</div>\n    <script`);
  } else {
    html = html.replace('<div id="root"></div>', `<div id="root">${bodyHtml}</div>`);
  }
  const out = routeToFile(routePath);
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, html, "utf8");
}

async function loadChapterCached(book, chapter) {
  const cacheFile = path.join(cacheDir, `${book.slug}-${chapter}.json`);
  if (fs.existsSync(cacheFile)) {
    return JSON.parse(fs.readFileSync(cacheFile, "utf8"));
  }
  let lastErr;
  for (let attempt = 0; attempt < FETCH_RETRIES; attempt++) {
    try {
      if (attempt > 0) {
        await new Promise((r) => setTimeout(r, RETRY_BASE_MS * attempt));
      }
      const data = await fetchChapterFromCdn(book, chapter);
      fs.mkdirSync(cacheDir, { recursive: true });
      fs.writeFileSync(cacheFile, JSON.stringify(data), "utf8");
      return data;
    } catch (e) {
      lastErr = e;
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

let written = 0;

for (const article of PROTESTANT_ARTICLES) {
  const { head, bodyHtml } = prerenderArticle(article);
  writePrerendered(head.path, head, bodyHtml);
  written++;
}

for (const page of prerenderBibleVerseDiscoveryPages()) {
  writePrerendered(page.head.path, page.head, page.bodyHtml);
  written++;
}

for (const pillar of PILLARS) {
  const { head, bodyHtml } = prerenderPillarHub(pillar);
  writePrerendered(head.path, head, bodyHtml);
  written++;
}

const chapterJobs = [];
for (const book of listBibleBooks()) {
  for (let c = 1; c <= book.chapters; c++) {
    chapterJobs.push({ book, chapter: c });
  }
}

console.log(`Prerendering ${written} editorial/hub pages…`);
console.log(`Fetching ${chapterJobs.length} Bible chapters (cache: ${cacheDir})…`);

let chaptersDone = 0;
const chapterFailures = [];
await mapPool(
  chapterJobs,
  async ({ book, chapter }) => {
    try {
      const data = await loadChapterCached(book, chapter);
      const { head, bodyHtml } = prerenderBibleChapter(book, chapter, data);
      writePrerendered(head.path, head, bodyHtml);
      chaptersDone++;
      if (chaptersDone % 100 === 0) {
        console.log(`  …${chaptersDone}/${chapterJobs.length} chapters`);
      }
    } catch (e) {
      chapterFailures.push(`${book.slug}/${chapter}`);
      console.error(`Failed ${book.slug}/${chapter}:`, e.message);
    }
  },
  CONCURRENCY
);

written += chaptersDone;
console.log(`Prerender complete: ${written} HTML files (articles + hubs + ${chaptersDone} chapters).`);

if (chapterFailures.length) {
  console.log(`Retrying ${chapterFailures.length} failed chapters (concurrency 1)…`);
  for (const key of chapterFailures) {
    const [slug, ch] = key.split("/");
    const book = listBibleBooks().find((b) => b.slug === slug);
    if (!book) continue;
    const chapter = Number(ch);
    try {
      const data = await loadChapterCached(book, chapter);
      const { head, bodyHtml } = prerenderBibleChapter(book, chapter, data);
      writePrerendered(head.path, head, bodyHtml);
      chaptersDone++;
    } catch (e) {
      console.error(`Still failed ${key}:`, e.message);
    }
  }
}

const minChapterCoverage = 0.98;
if (chaptersDone / chapterJobs.length < minChapterCoverage) {
  console.error(
    `Prerender FAILED: only ${chaptersDone}/${chapterJobs.length} Bible chapters (${Math.round((chaptersDone / chapterJobs.length) * 100)}%).`
  );
  process.exit(1);
}
