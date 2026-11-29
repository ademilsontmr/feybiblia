/**
 * Post-build static HTML for crawlers: articles, pillar hubs, Bible chapters,
 * plus React-rendered pages (home, static pages, Bible books) via dist-ssr/entry-server.mjs.
 * Writes dist/<route>/index.html with meta + visible body inside #root.
 */
import fs from "fs";
import path from "path";
import zlib from "zlib";
import { PROTESTANT_ARTICLES } from "../src/data/protestantArticles.ts";
import { listBibleBooks } from "../src/lib/bibleBooks.ts";
import { PILLARS } from "../src/lib/pillars.ts";
import { applyHeadToTemplate, applyHelmetHeadToTemplate } from "../src/prerender/head.ts";
import { siteFooterHtml, siteHeaderHtml } from "../src/prerender/siteChrome.ts";
import {
  prerenderArticle,
  prerenderBibleChapter,
  prerenderBibleVerseDiscoveryPages,
  prerenderPillarHub,
} from "../src/prerender/pages.ts";

const root = process.cwd();
const distDir = path.join(root, "dist");
const indexPath = path.join(distDir, "index.html");
/**
 * Clean SPA shell. As 404.html, Cloudflare Pages serves it with a real 404 status for unmatched paths
 * (and stops falling back to dist/index.html, which becomes the prerendered home page).
 */
const shellPath = path.join(distDir, "404.html");
/** Client-only routes that must return 200 (Stripe return/cancel URLs land here directly). */
const CLIENT_ONLY_ROUTES = {
  "/pago/": "Pago seguro | Fe y Biblia",
  "/pago-exitoso/": "Pago confirmado | Fe y Biblia",
  "/resultados-del-test/": "Resultados de tu test de fe | Fe y Biblia",
};
const templatePath = fs.existsSync(shellPath) ? shellPath : indexPath;
const ssrEntryPath = path.join(root, "dist-ssr", "entry-server.mjs");
const cacheDir = path.join(root, "scripts/.cache/bible-chapters");
const localBiblePath = path.join(root, "data/rv1909-bible-chapters.json.gz");
const localBiblePlainPath = path.join(root, "data/rv1909-bible-chapters.json");

const CONCURRENCY = 8;

function loadLocalBible() {
  try {
    if (fs.existsSync(localBiblePath)) {
      return JSON.parse(zlib.gunzipSync(fs.readFileSync(localBiblePath)).toString("utf8"));
    }
    if (fs.existsSync(localBiblePlainPath)) {
      return JSON.parse(fs.readFileSync(localBiblePlainPath, "utf8"));
    }
  } catch (e) {
    console.error(`Could not read local RV1909 Bible:`, e.message);
  }
  return {};
}

const localBible = loadLocalBible();
const localChapterCount = Object.keys(localBible).length;
if (localChapterCount) {
  console.log(`Loaded ${localChapterCount} RV1909 chapters from ${path.relative(root, localBiblePath)}`);
}

/**
 * The Reina-Valera 1909 text ships in data/rv1909-bible-chapters.json.gz. There is no network fallback:
 * the old English (WEB) CDNs would mix another language into the Spanish site.
 */
async function fetchChapterFromNetwork(book, chapter) {
  throw new Error(`RV1909 chapter missing from local data: ${book.slug}/${chapter}`);
}

if (!fs.existsSync(templatePath)) {
  console.error("Run vite build first — dist/index.html missing.");
  process.exit(1);
}

// A re-run without `vite build` reads the 404 shell written below: drop its noindex/title again.
const DEFAULT_TITLE = "Fe y Biblia | Biblia, oraciones, devocionales y estudio bíblico";
const template = fs
  .readFileSync(templatePath, "utf8")
  .replace(/\s*<meta name="robots" content="noindex, nofollow" \/>/, "")
  .replace(/<title>[^<]*<\/title>/, `<title>${DEFAULT_TITLE}</title>`);
if (!template.includes('<div id="root"></div>')) {
  console.error(`Template ${templatePath} is not a clean SPA shell — run vite build first.`);
  process.exit(1);
}
/** Shell for pages that must never be indexed: own <title> and robots noindex before any JS runs. */
function noindexShell(title) {
  return template
    .replace(/<title>[^<]*<\/title>/, `<title>${title}</title>`)
    .replace("</head>", '    <meta name="robots" content="noindex, nofollow" />\n  </head>');
}
fs.writeFileSync(shellPath, noindexShell("Página no encontrada | Fe y Biblia"), "utf8");

function routeToFile(routePath) {
  if (routePath === "/") return indexPath;
  const clean = routePath.replace(/^\//, "").replace(/\/$/, "");
  return path.join(distDir, clean, "index.html");
}

for (const [route, title] of Object.entries(CLIENT_ONLY_ROUTES)) {
  const out = routeToFile(route);
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, noindexShell(title), "utf8");
}

function writeHtml(routePath, headApplied, bodyHtml) {
  const html = headApplied.replace('<div id="root"></div>', `<div id="root">${bodyHtml}</div>`);
  const out = routeToFile(routePath);
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, html, "utf8");
}

function writePrerendered(routePath, head, bodyHtml, afterRoot = "") {
  let headApplied = applyHeadToTemplate(template, head);
  if (afterRoot) headApplied = headApplied.replace('<div id="root"></div>', `<div id="root"></div>${afterRoot}`);
  writeHtml(routePath, headApplied, `${siteHeaderHtml()}\n${bodyHtml}\n${siteFooterHtml()}`);
}

/** Inline article JSON (outside #root) so the client renders the body without a second request. */
/** Inline chapter JSON so the client shows the text immediately instead of a loader after the swap. */
function chapterDataScript(book, chapter, data) {
  const json = JSON.stringify({ book: book.slug, chapter, data })
    .replace(/</g, "\\u003c").replace(/\u2028/g, "\\u2028").replace(/\u2029/g, "\\u2029");
  return `<script type="application/json" id="chapter-data">${json}</script>`;
}

function articleDataScript(article) {
  const json = JSON.stringify(article).replace(/</g, "\\u003c").replace(/\u2028/g, "\\u2028").replace(/\u2029/g, "\\u2029");
  return `<script type="application/json" id="article-data">${json}</script>`;
}

async function loadChapterCached(book, chapter) {
  const key = `${book.slug}/${chapter}`;
  if (localBible[key]?.verses?.length) {
    return localBible[key];
  }
  const cacheFile = path.join(cacheDir, `${book.slug}-${chapter}.json`);
  if (fs.existsSync(cacheFile)) {
    return JSON.parse(fs.readFileSync(cacheFile, "utf8"));
  }
  const data = await fetchChapterFromNetwork(book, chapter);
  fs.mkdirSync(cacheDir, { recursive: true });
  fs.writeFileSync(cacheFile, JSON.stringify(data), "utf8");
  return data;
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
  writePrerendered(head.path, head, bodyHtml, articleDataScript(article));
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

if (!fs.existsSync(ssrEntryPath)) {
  console.error(`Missing ${ssrEntryPath} — run: vite build --config vite.ssr.config.ts`);
  process.exit(1);
}
const { renderSsrPages } = await import(ssrEntryPath);
const ssr = renderSsrPages();
if (ssr.failures.length) {
  for (const f of ssr.failures) console.error(`SSR failed ${f.path}: ${f.error}`);
  process.exit(1);
}
for (const page of ssr.pages) {
  writeHtml(page.path, applyHelmetHeadToTemplate(template, page.headHtml), page.bodyHtml);
  written++;
}
console.log(`SSR prerendered ${ssr.pages.length} React pages (home, static pages, Bible books).`);

const chapterJobs = [];
for (const book of listBibleBooks()) {
  for (let c = 1; c <= book.chapters; c++) {
    chapterJobs.push({ book, chapter: c });
  }
}

console.log(`Prerendering ${written} editorial/hub pages…`);
console.log(
  `Rendering ${chapterJobs.length} Bible chapters (local: ${localChapterCount}, cache: ${cacheDir})…`
);

let chaptersDone = 0;
const chapterFailures = [];
await mapPool(
  chapterJobs,
  async ({ book, chapter }) => {
    try {
      const data = await loadChapterCached(book, chapter);
      const { head, bodyHtml } = prerenderBibleChapter(book, chapter, data);
      writePrerendered(head.path, head, bodyHtml, chapterDataScript(book, chapter, data));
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
      writePrerendered(head.path, head, bodyHtml, chapterDataScript(book, chapter, data));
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
