import fs from "fs";
import path from "path";

const root = path.resolve(process.cwd());
const articlesPath = path.join(root, "src/data/protestantArticles.ts");
const articlesSource = fs.readFileSync(articlesPath, "utf8");

const exclude = new Set(["/checkout", "/payment-success", "/quiz-results", "/resultado"]);
const staticRoutes = [
  "/",
  "/quiz",
  "/bible",
  "/prayers",
  "/devotionals",
  "/bible-study",
  "/protestantism",
  "/christian-living",
  "/terms",
  "/privacy",
  "/contact",
  "/donate",
  "/about",
  "/daily-verse",
  "/random-bible-verse",
];

const bibleIndexPath = path.join(root, "src/data/bibleIndex.ts");
const bibleSource = fs.readFileSync(bibleIndexPath, "utf8");
const bibleBookRoutes = [];
const bibleChapterRoutes = [];
const bookChapterPattern =
  /"slug":\s*"([^"]+)",\s*\n\s*"name":\s*"[^"]+",\s*\n\s*"testament":\s*"[^"]+",\s*\n\s*"chapters":\s*(\d+)/g;
for (const match of bibleSource.matchAll(bookChapterPattern)) {
  const slug = match[1];
  const chapterCount = Number(match[2]);
  bibleBookRoutes.push(`/bible/${slug}`);
  for (let chapter = 1; chapter <= chapterCount; chapter++) {
    bibleChapterRoutes.push(`/bible/${slug}/${chapter}`);
  }
}

const articleRoutes = [];
for (const match of articlesSource.matchAll(/pillar:\s*"([^"]+)",\s*\n\s*slug:\s*"([^"]+)"/g)) {
  articleRoutes.push(`/${match[1]}/${match[2]}`);
}

const routes = [...staticRoutes, ...bibleBookRoutes, ...bibleChapterRoutes, ...articleRoutes].filter(
  (r) => !exclude.has(r)
);

const lastmod = new Date().toISOString().slice(0, 10);

const bibleChapterPattern = /^\/bible\/[^/]+\/\d+$/;

const priority = (routePath) => {
  if (routePath === "/") return "1.0";
  if (routePath === "/bible") return "0.95";
  if (bibleChapterPattern.test(routePath)) return "0.75";
  if (["/prayers", "/devotionals", "/bible-study", "/protestantism", "/christian-living"].includes(routePath))
    return "0.9";
  if (routePath === "/quiz") return "0.6";
  if (
    ["/terms", "/privacy", "/contact", "/donate", "/about", "/daily-verse", "/random-bible-verse"].includes(
      routePath
    )
  )
    return "0.4";
  return "0.8";
};

const changefreq = (routePath) => {
  if (routePath === "/") return "weekly";
  if (routePath.startsWith("/bible/") || routePath.startsWith("/prayers/")) return "monthly";
  return "monthly";
};

const urls = routes
  .sort((a, b) => a.localeCompare(b))
  .map(
    (routePath) => `  <url>
    <loc>https://faithandbible.com${routePath}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>${changefreq(routePath)}</changefreq>
    <priority>${priority(routePath)}</priority>
  </url>`
  )
  .join("\n");

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;

const outPath = path.join(root, "public/sitemap.xml");
fs.writeFileSync(outPath, xml);
console.log(`Wrote ${routes.length} URLs to public/sitemap.xml`);
