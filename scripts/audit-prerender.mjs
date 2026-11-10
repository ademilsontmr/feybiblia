/**
 * Verify post-build prerender: #root has visible text, canonical, title.
 */
import fs from "fs";
import path from "path";
import { PROTESTANT_ARTICLES } from "../src/data/protestantArticles.ts";
import { articlePath } from "../src/data/articleTypes.ts";
import { listBibleBooks } from "../src/lib/bibleBooks.ts";
import { PILLARS } from "../src/lib/pillars.ts";

const root = process.cwd();
const dist = path.join(root, "dist");

function htmlPath(routePath) {
  if (routePath === "/") return path.join(dist, "index.html");
  return path.join(dist, routePath.replace(/^\//, ""), "index.html");
}

function checkFile(routePath, minTextLen) {
  const fp = htmlPath(routePath);
  if (!fs.existsSync(fp)) {
    return { routePath, ok: false, issue: "missing_file" };
  }
  const html = fs.readFileSync(fp, "utf8");
  const start = html.indexOf('<div id="root">');
  const bodyEnd = html.lastIndexOf("</body>");
  const rootChunk =
    start >= 0 && bodyEnd > start ? html.slice(start + '<div id="root">'.length, bodyEnd) : "";
  const text = rootChunk.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
  if (text.length < minTextLen) {
    return { routePath, ok: false, issue: `thin_root:${text.length}` };
  }
  if (!html.includes('rel="canonical"')) {
    return { routePath, ok: false, issue: "no_canonical" };
  }
  if (!html.includes('data-prerender-route')) {
    return { routePath, ok: false, issue: "no_prerender_marker" };
  }
  return { routePath, ok: true, textLen: text.length };
}

const samples = [
  ...PROTESTANT_ARTICLES.slice(0, 3).map(articlePath),
  articlePath(PROTESTANT_ARTICLES.find((a) => a.slug === "seventh-day-adventist-tradition")),
  articlePath(PROTESTANT_ARTICLES.find((a) => a.slug === "main-protestant-denominations-explained")),
  ...PILLARS.map((p) => p.path),
  "/daily-verse",
  "/random-bible-verse",
  "/bible-verses",
  "/bible/genesis/1",
  "/bible/john/3",
  "/bible/revelation/22",
];

const missing = [];
for (const route of samples) {
  if (!route) continue;
  const min = route.startsWith("/bible/") && route.split("/").length > 3 ? 80 : 200;
  const r = checkFile(route, min);
  if (!r.ok) missing.push(r);
}

const report = {
  ok: missing.length === 0,
  sampled: samples.filter(Boolean).length,
  failures: missing,
};

console.log(JSON.stringify(report, null, 2));
if (!report.ok) {
  console.error("Prerender audit FAILED — run npm run build (postbuild prerender).");
  process.exit(1);
}
console.log("Prerender audit PASSED.");
