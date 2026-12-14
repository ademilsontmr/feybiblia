import fs from "fs";
import path from "path";
import { PROTESTANT_ARTICLES } from "../src/data/protestantArticles.ts";
import { articlePath } from "../src/data/articleTypes.ts";
import { listBibleBooks } from "../src/lib/bibleBooks.ts";

const root = path.resolve(process.cwd());

const exclude = new Set(["/pago", "/pago-exitoso", "/resultados-del-test", "/resultado", "/404"]);

const staticRoutes = [
  "/",
  "/blog",
  "/test",
  "/biblia",
  "/oraciones",
  "/devocionales",
  "/estudio-biblico",
  "/protestantismo",
  "/vida-cristiana",
  "/terminos",
  "/privacidad",
  "/contacto",
  "/donar",
  "/acerca-de",
  "/equipo-editorial",
  "/versiculo-biblico-del-dia",
  "/versiculo-aleatorio",
  "/versiculos-biblicos",
];

const bibleBookRoutes = [];
const bibleChapterRoutes = [];
for (const book of listBibleBooks()) {
  bibleBookRoutes.push(`/biblia/${book.slug}`);
  for (let chapter = 1; chapter <= book.chapters; chapter++) {
    bibleChapterRoutes.push(`/biblia/${book.slug}/${chapter}`);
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

/**
 * lastmod must reflect real content changes, not the build date: search engines stop trusting a sitemap
 * whose dates all move on every deploy. Bump these constants when that content actually changes.
 */
const BIBLE_TEXT_LASTMOD = "2026-11-16"; // vendored Reina-Valera 1909 chapter text
const STATIC_PAGES_LASTMOD = "2026-11-16"; // about, terms, privacy, contact, donate, quiz
const VERSE_TOOLS_LASTMOD = "2026-11-10"; // daily verse and random verse tools

const maxDate = (dates) => dates.reduce((a, b) => (b > a ? b : a), "2026-01-01");
const articleDate = (a) => a.updated ?? a.published;
const newestArticle = maxDate(PROTESTANT_ARTICLES.map(articleDate));
const newestByPillar = new Map();
for (const a of PROTESTANT_ARTICLES) {
  newestByPillar.set(a.pillar, maxDate([newestByPillar.get(a.pillar) ?? "2026-01-01", articleDate(a)]));
}
const bibleChapterPattern = /^\/biblia\/[^/]+\/\d+$/;

const pathLooksLikeFile = (pathname) => /\.[a-zA-Z0-9]+$/.test(pathname);

/** Match Cloudflare canonical URLs (trailing slash on routes). */
const sitemapLocPath = (routePath) => {
  if (routePath === "/") return "/";
  if (pathLooksLikeFile(routePath) || routePath.endsWith("/")) return routePath;
  return `${routePath}/`;
};

const priority = (routePath) => {
  if (routePath === "/") return "1.0";
  if (routePath === "/biblia") return "0.95";
  if (bibleChapterPattern.test(routePath)) return "0.75";
  if (["/oraciones", "/devocionales", "/estudio-biblico", "/protestantismo", "/vida-cristiana"].includes(routePath))
    return "0.9";
  if (routePath === "/test") return "0.6";
  if (
    [
      "/terminos",
      "/privacidad",
      "/contacto",
      "/donar",
      "/acerca-de",
      "/equipo-editorial",
      "/versiculo-biblico-del-dia",
      "/versiculo-aleatorio",
      "/versiculos-biblicos",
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
  if (routePath.startsWith("/biblia/") || routePath.startsWith("/oraciones/")) return "monthly";
  return "monthly";
};

const lastmodForRoute = (routePath) => {
  const article = articleLastmodByRoute.get(routePath);
  if (article) return article;
  if (["/", "/blog", "/versiculos-biblicos"].includes(routePath)) return newestArticle;
  if (routePath === "/biblia") return maxDate([BIBLE_TEXT_LASTMOD, newestByPillar.get("biblia") ?? BIBLE_TEXT_LASTMOD]);
  if (routePath.startsWith("/biblia/")) return BIBLE_TEXT_LASTMOD;
  const pillar = routePath.slice(1);
  if (newestByPillar.has(pillar)) return newestByPillar.get(pillar);
  if (["/versiculo-biblico-del-dia", "/versiculo-aleatorio"].includes(routePath)) return VERSE_TOOLS_LASTMOD;
  return STATIC_PAGES_LASTMOD;
};

const urls = [...new Set(routes)]
  .sort((a, b) => a.localeCompare(b))
  .map(
    (routePath) => `  <url>
    <loc>https://feybiblia.com${sitemapLocPath(routePath)}</loc>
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
