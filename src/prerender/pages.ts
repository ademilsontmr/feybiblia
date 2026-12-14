import type { ProtestantArticle } from "@/data/articleTypes";
import { articlePath } from "@/data/articleTypes";
import { PROTESTANT_ARTICLES, getArticle } from "@/data/protestantArticles";
import { getArticleFaq, withCatholicContext, getArticleUpdated, formatArticleDate } from "@/lib/articleEeat";
import { articleJsonLd, bibleChapterDescription, bibleChapterJsonLd, faqPageJsonLd } from "@/lib/structuredData";
import { PROTESTANT_DENOMINATIONS_HUB_SLUG } from "@/lib/protestantDenominationsNav";
import { protestantDenominationsHubItemListJsonLd } from "@/lib/denominationsHubJsonLd";
import type { BibleChapterResponse } from "@/lib/bibleApi";
import type { BibleBookMeta } from "@/data/bibleIndex";
import { testamentLabel } from "@/lib/bibleBooks";
import { absoluteUrl, SITE_NAME, withBrand } from "@/lib/site";
import { bibleChapterPath } from "@/lib/bibleReferenceLink";
import { blocksToHtml } from "./blocksToHtml";
import type { PrerenderHead } from "./head";
import { richTextToHtml } from "./richText";
import { escapeHtml } from "./escape";
import { computeReadMinutes, countWordsInBlocks } from "@/lib/readMinutes";
import { citedChapters } from "@/lib/chapterArticleRefs";
import { getArticlePhraseLinks } from "@/lib/articleInternalLinks";
import { getRelatedArticles } from "@/lib/articleRelated";
import { getCrossPillarSuggestion } from "@/lib/articleCrossPillar";
import { getPillar } from "@/lib/pillars";
import { listBibleBooks } from "@/lib/bibleBooks";
import { bibleBookPath } from "@/lib/bibleReferenceLink";
import type { PhraseLinkContext } from "./richText";
import { breadcrumbJsonLd, breadcrumbsHtml } from "./siteChrome";
import { chapterLabel, getChapterExtras, pickQuotedVerse, verseAnchorId } from "@/lib/chapterRefsData";

const PHRASE_LINKS = getArticlePhraseLinks();

function phraseContext(selfPath: string): PhraseLinkContext {
  return { phrases: PHRASE_LINKS, selfPath, linked: new Set([selfPath]) };
}

function faqToHtml(faq: { question: string; answer: string }[], ctx?: PhraseLinkContext): string {
  if (!faq.length) return "";
  const items = faq
    .map(
      (f) =>
        `<div><dt><strong>${escapeHtml(f.question)}</strong></dt><dd>${richTextToHtml(f.answer, ctx)}</dd></div>`
    )
    .join("\n");
  return `<section id="article-faq"><h2>Preguntas frecuentes</h2><dl>${items}</dl></section>`;
}

export function prerenderArticle(article: ProtestantArticle): { head: PrerenderHead; bodyHtml: string } {
  const path = articlePath(article);
  const faq = getArticleFaq(article);
  const blocks = withCatholicContext(article.blocks, article);
  const updated = getArticleUpdated(article);
  const isDenominationsHub =
    article.pillar === "protestantismo" && article.slug === PROTESTANT_DENOMINATIONS_HUB_SLUG;
  const pillar = getPillar(article.pillar);
  const crumbs = [
    { name: "Inicio", path: "/" },
    ...(pillar ? [{ name: pillar.navLabel, path: pillar.path }] : []),
    { name: article.title, path },
  ];
  const ctx = phraseContext(path);
  const related = getRelatedArticles(article, 4);
  const cross = getCrossPillarSuggestion(article);
  const relatedHtml = related.length
    ? `<section aria-labelledby="related-heading"><h2 id="related-heading">Artículos relacionados</h2><ul>${related
        .map(
          (r) =>
            `<li><a href="${articlePath(r)}">${escapeHtml(r.title)}</a><p>${escapeHtml(r.description)}</p></li>`
        )
        .join("")}</ul></section>`
    : "";
  const crossHtml = cross
    ? `<aside><p>Continúa en <a href="${escapeHtml(cross.pillarPath.endsWith("/") ? cross.pillarPath : `${cross.pillarPath}/`)}">${escapeHtml(cross.pillarLabel)}</a>: <a href="${articlePath(cross.article)}">${escapeHtml(cross.article.title)}</a></p></aside>`
    : "";

  const jsonLd: Record<string, unknown>[] = [
    breadcrumbJsonLd(crumbs),
    articleJsonLd({
      headline: article.title,
      description: article.description,
      path,
      datePublished: article.published,
      dateModified: updated,
      section: pillar?.navLabel,
      keywords: article.keywords,
      person: article.person,
      wordCount: countWordsInBlocks(article.blocks),
      readMinutes: computeReadMinutes(article.blocks),
      citedChapters: citedChapters(article),
    }),
    faqPageJsonLd(faq),
  ];
  if (isDenominationsHub) {
    jsonLd.push(
      {
        "@context": "https://schema.org",
        "@type": "CollectionPage",
        name: article.title,
        description: article.description,
        url: absoluteUrl(path),
        inLanguage: "es",
      },
      protestantDenominationsHubItemListJsonLd()
    );
  }

  const bodyHtml = `<main id="contenido" class="prerender-main" data-prerender-route="${escapeHtml(path)}">
${breadcrumbsHtml(crumbs)}
<article>
<header>
<h1>${escapeHtml(article.title)}</h1>
<p class="lead">${escapeHtml(article.description)}</p>
<p><small>${computeReadMinutes(blocks)} min de lectura · ${SITE_NAME} · Actualizado <time datetime="${updated}">${escapeHtml(formatArticleDate(updated))}</time></small></p>
</header>
${blocksToHtml(blocks, ctx)}
${faqToHtml(faq, ctx)}
</article>
${relatedHtml}
${crossHtml}
</main>`;

  return {
    head: {
      title: withBrand(article.title),
      description: article.description,
      keywords: article.keywords,
      path,
      ogType: "article",
      article: { publishedTime: article.published, modifiedTime: updated, section: pillar?.navLabel },
      jsonLd,
    },
    bodyHtml,
  };
}

export function prerenderBibleChapter(
  book: BibleBookMeta,
  chapter: number,
  data: BibleChapterResponse
): { head: PrerenderHead; bodyHtml: string } {
  const path = bibleChapterPath(book.slug, chapter);
  const extras = getChapterExtras(book.slug, chapter);
  const label = chapterLabel(book, chapter);
  const quoted = pickQuotedVerse(data.verses, extras);
  const description = bibleChapterDescription(label, quoted, data.verses.length);
  const citingArticles = extras.articles.flatMap((a) => getArticle(a.pillar, a.slug) ?? []);
  const books = listBibleBooks();
  const bookIndex = books.findIndex((b) => b.slug === book.slug);
  const prev =
    chapter > 1
      ? { label: `${book.name} ${chapter - 1}`, path: bibleChapterPath(book.slug, chapter - 1) }
      : bookIndex > 0
        ? {
            label: `${books[bookIndex - 1].name} ${books[bookIndex - 1].chapters}`,
            path: bibleChapterPath(books[bookIndex - 1].slug, books[bookIndex - 1].chapters),
          }
        : null;
  const next =
    chapter < book.chapters
      ? { label: `${book.name} ${chapter + 1}`, path: bibleChapterPath(book.slug, chapter + 1) }
      : bookIndex < books.length - 1
        ? { label: `${books[bookIndex + 1].name} 1`, path: bibleChapterPath(books[bookIndex + 1].slug, 1) }
        : null;
  const crumbs = [
    { name: "Inicio", path: "/" },
    { name: "Santa Biblia", path: "/biblia" },
    { name: book.name, path: bibleBookPath(book.slug) },
    { name: `Capítulo ${chapter}`, path },
  ];
  const chapterNav = `<nav aria-label="Navegación de capítulos"><ul>${
    prev ? `<li><a href="${escapeHtml(prev.path)}" rel="prev">Anterior: ${escapeHtml(prev.label)}</a></li>` : ""
  }<li><a href="${escapeHtml(bibleBookPath(book.slug))}">Todos los capítulos de ${escapeHtml(book.name)}</a></li>${
    next ? `<li><a href="${escapeHtml(next.path)}" rel="next">Siguiente: ${escapeHtml(next.label)}</a></li>` : ""
  }</ul></nav>`;
  const verses = data.verses
    .map(
      (v) =>
        `<p id="${verseAnchorId(v.verse)}"><sup>${v.verse}</sup> ${escapeHtml(v.text).replace(/\n/g, "<br>")}</p>`
    )
    .join("\n");
  const summaryHtml = extras.summary
    ? `<section aria-labelledby="chapter-summary-heading">
<h2 id="chapter-summary-heading">Resumen de ${escapeHtml(label)}</h2>
<p>${escapeHtml(extras.summary)}</p>
</section>`
    : "";
  const featuredHtml = quoted?.featured
    ? `<aside aria-labelledby="featured-verse-heading">
<h2 id="featured-verse-heading">Versículo destacado de ${escapeHtml(label)}</h2>
<blockquote><p>«${escapeHtml(quoted.text.replace(/\s+/g, " ").trim())}»</p>
<footer><a href="#${verseAnchorId(quoted.verse)}">${escapeHtml(label)}:${quoted.verse}</a> (RV1909)</footer></blockquote>
</aside>`
    : "";
  const citingHtml = citingArticles.length
    ? `<section aria-labelledby="chapter-articles-heading">
<h2 id="chapter-articles-heading">Artículos que citan ${escapeHtml(label)}</h2>
<ul>${citingArticles
        .map(
          (a) =>
            `<li><a href="${escapeHtml(articlePath(a))}">${escapeHtml(a.title)}</a><p>${escapeHtml(a.description)}</p></li>`
        )
        .join("")}</ul>
</section>`
    : "";

  const bodyHtml = `<main id="contenido" class="prerender-main" data-prerender-route="${path}">
${breadcrumbsHtml(crumbs)}
<article>
<header>
<h1>${escapeHtml(label)}</h1>
<p>${escapeHtml(testamentLabel(book.testament))} · ${data.verses.length} versículos · ${escapeHtml(data.translation)}</p>
</header>
${summaryHtml}
${featuredHtml}
<div class="scripture-text">
<h2 class="sr-only">Texto de ${escapeHtml(label)} (Reina-Valera 1909)</h2>
${verses}
</div>
${citingHtml}
${chapterNav}
</article>
</main>`;

  return {
    head: {
      title: `${label} — Reina-Valera 1909 | Fe y Biblia`,
      description,
      path,
      ogType: "article",
      imageTitle: `${label} — Reina-Valera 1909`,
      jsonLd: [
        bibleChapterJsonLd(book, chapter, {
          path,
          bookPath: bibleBookPath(book.slug),
          description,
          verseCount: data.verses.length,
          label,
          abstract: extras.summary,
        }),
        breadcrumbJsonLd(crumbs),
      ],
    },
    bodyHtml,
  };
}

/** Routes included in static prerender (revenue / index priority). */
export function listPrerenderArticlePaths(): string[] {
  return PROTESTANT_ARTICLES.map(articlePath);
}
