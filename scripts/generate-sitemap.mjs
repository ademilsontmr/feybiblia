import fs from "fs";
import path from "path";
import { PROTESTANT_ARTICLES } from "../src/data/protestantArticles.ts";
import { articlePath } from "../src/data/articleTypes.ts";
import { listBibleBooks } from "../src/lib/bibleBooks.ts";

const root = path.resolve(process.cwd());

const exclude = new Set(["/checkout", "/payment-success", "/quiz-results", "/resultado", "/404"]);

const staticRoutes = [
  "/",
  "/blog",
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
  "/bible-verses",
];

const bibleBookRoutes = [];
const bibleChapterRoutes = [];
for (const book of listBibleBooks()) {
  bibleBookRoutes.push(`/bible/${book.slug}`);
  for (let chapter = 1; chapter <= book.chapters; chapter++) {
    bibleChapterRoutes.push(`/bible/${book.slug}/${chapter}`);
  }
}

const articleLastmodByRoute = new Map();
const articleRoutes = PROTESTANT_ARTICLES.map((article) => {
  const route = articlePath(article);
  articleLastmodByRoute.set(route, article.updated ?? article.published);
  return route;
});

const routes = [...staticRoutes, ...bibleBookRoutes, ...bibleChapterRoutes, ...articleRoutes].filter(
  (r) => !exclude.has(r)
);

const siteLastmod = new Date().toISOString().slice(0, 10);
const bibleChapterPattern = /^\/bible\/[^/]+\/\d+$/;

const pathLooksLikeFile = (pathname) => /\.[a-zA-Z0-9]+$/.test(pathname);

/** Match Cloudflare canonical URLs (trailing slash on routes). */
const sitemapLocPath = (routePath) => {
  if (routePath === "/") return "/";
  if (pathLooksLikeFile(routePath) || routePath.endsWith("/")) return routePath;
  return `${routePath}/`;
};

const priority = (routePath) => {
  if (routePath === "/") return "1.0";
  if (routePath === "/bible") return "0.95";
  if (bibleChapterPattern.test(routePath)) return "0.75";
  if (["/prayers", "/devotionals", "/bible-study", "/protestantism", "/christian-living"].includes(routePath))
    return "0.9";
  if (routePath === "/quiz") return "0.6";
  if (
    [
      "/terms",
      "/privacy",
      "/contact",
      "/donate",
      "/about",
      "/daily-verse",
      "/random-bible-verse",
      "/bible-verses",
      "/blog",
    ].includes(
      routePath
    )
  )
    return "0.5";
  return "0.8";
};

const changefreq = (routePath) => {
  if (routePath === "/") return "weekly";
  if (routePath.startsWith("/bible/") || routePath.startsWith("/prayers/")) return "monthly";
  return "monthly";
};

const lastmodForRoute = (routePath) => articleLastmodByRoute.get(routePath) ?? siteLastmod;

const urls = [...new Set(routes)]
  .sort((a, b) => a.localeCompare(b))
  .map(
    (routePath) => `  <url>
    <loc>https://faithandbible.com${sitemapLocPath(routePath)}</loc>
    <lastmod>${lastmodForRoute(routePath)}</lastmod>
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
console.log(`Wrote ${new Set(routes).size} URLs to public/sitemap.xml`);
