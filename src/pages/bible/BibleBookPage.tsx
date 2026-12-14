import { Link, useParams } from "react-router-dom";
import { SiteShell } from "@/components/layout/SiteShell";
import { PageSEO, breadcrumbJsonLd } from "@/components/seo/PageSEO";
import { bibleBookJsonLd } from "@/lib/structuredData";
import { BibleBreadcrumbs } from "@/components/bible/BibleBreadcrumbs";
import { Button } from "@/components/ui/button";
import { ShareButtons } from "@/components/content/ShareButtons";
import { getBibleBook, testamentLabel } from "@/lib/bibleBooks";
import { bibleBookPageKeywords } from "@/lib/sitePageKeywords";
import { bibleBookPath, bibleChapterPath } from "@/lib/bibleReferenceLink";
import { SITE_ROUTES } from "@/lib/siteNav";
import { BOOK_INTROS } from "@/data/bookIntros";
import { BOOK_KEY_VERSES } from "@/data/generated/bookKeyVerses.generated";
import { getArticleMeta } from "@/data/articleCatalog";
import { articlePath } from "@/data/articleTypes";
import { chapterLabel, firstSentence, getBookExtras, verseAnchorId } from "@/lib/chapterRefsData";
import NotFound from "@/pages/NotFound";

/** Meta description for a book page, kept within ~160 characters. */
function bookDescription(name: string, chapters: number, theme?: string): string {
  const text = chapters === 1 ? "el texto completo" : `los ${chapters} capítulos`;
  if (!theme) return `Lee el libro de ${name} en línea: ${text} en la Biblia Reina-Valera 1909 (RV1909).`;
  const full = `${name}: ${theme}. Introducción, versículo clave y ${text} en la Reina-Valera 1909.`;
  return full.length <= 160 ? full : `${name}: ${theme}. Lee ${text} en la Reina-Valera 1909.`;
}

export default function BibleBookPage() {
  const { book: bookSlug } = useParams<{ book: string }>();
  const book = bookSlug ? getBibleBook(bookSlug) : undefined;
  if (!book) return <NotFound />;

  const testament = testamentLabel(book.testament);
  const intro = BOOK_INTROS[book.slug];
  const keyVerse = BOOK_KEY_VERSES[book.slug];
  const keyLabel = keyVerse ? `${chapterLabel(book, keyVerse.chapter)}:${keyVerse.verse}` : "";
  const { summarizedChapters, articles } = getBookExtras(book.slug);
  const citingArticles = articles.flatMap((a) => getArticleMeta(a.pillar, a.slug) ?? []);
  const description = bookDescription(book.name, book.chapters, intro?.theme);
  const countLabel = `${book.chapters} ${book.chapters === 1 ? "capítulo" : "capítulos"}`;

  return (
    <>
      <PageSEO
        title={`${book.name}: introducción y ${book.chapters === 1 ? "texto completo" : "capítulos"} | Fe y Biblia`}
        description={description}
        path={bibleBookPath(book.slug)}
        keywords={bibleBookPageKeywords(book)}
        jsonLd={[
          bibleBookJsonLd(book, (n) => bibleChapterPath(book.slug, n), bibleBookPath(book.slug), {
            description,
            abstract: intro?.intro,
          }),
          breadcrumbJsonLd([
            { name: "Inicio", path: "/" },
            { name: "Santa Biblia", path: SITE_ROUTES.bible },
            { name: book.name, path: bibleBookPath(book.slug) },
          ]),
        ]}
      />
      <SiteShell mainClassName="mx-auto w-full max-w-4xl px-4 py-10 md:py-14">
        <BibleBreadcrumbs
          items={[{ label: "Inicio", to: "/" }, { label: "Biblia", to: SITE_ROUTES.bible }, { label: book.name }]}
        />

        <header className="mb-10 text-center">
          <h1 className="font-display text-3xl font-bold text-primary md:text-4xl">{book.name}</h1>
          <p className="mt-2 text-text-muted">
            {testament} · {countLabel} · Reina-Valera 1909
          </p>
          <ShareButtons
            path={bibleBookPath(book.slug)}
            text={`${book.name} — Biblia Reina-Valera 1909`}
            label={`Compartir el libro de ${book.name}`}
            className="mt-3 justify-center"
          />
        </header>

        {intro && (
          <section aria-labelledby="book-intro-heading" className="mx-auto mb-10 max-w-3xl">
            <h2 id="book-intro-heading" className="font-display text-2xl font-bold text-primary">
              Introducción a {book.name}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-text">{intro.intro}</p>
          </section>
        )}

        {keyVerse && (
          <aside
            aria-labelledby="book-key-verse-heading"
            className="mx-auto mb-12 max-w-3xl rounded-2xl border border-primary/20 bg-primary/5 p-6"
          >
            <h2 id="book-key-verse-heading" className="text-xs font-semibold uppercase tracking-widest text-primary">
              Versículo clave de {book.name}
            </h2>
            <blockquote className="mt-3">
              <p className="font-display text-lg leading-relaxed text-text md:text-xl">&ldquo;{keyVerse.text}&rdquo;</p>
              <footer className="mt-3 text-sm font-semibold text-accent">
                <Link
                  to={`${bibleChapterPath(book.slug, keyVerse.chapter)}#${verseAnchorId(keyVerse.verse)}`}
                  className="hover:underline"
                >
                  {keyLabel}
                </Link>{" "}
                (RV1909)
              </footer>
            </blockquote>
          </aside>
        )}

        <h2 className="mb-6 text-center font-display text-xl font-semibold text-text" id="chapters">
          {book.chapters === 1 ? `Leer ${book.name}` : `Los ${book.chapters} capítulos de ${book.name}`}
        </h2>
        <nav aria-labelledby="chapters" className="grid grid-cols-3 gap-3 sm:grid-cols-4 md:grid-cols-6">
          {Array.from({ length: book.chapters }, (_, i) => i + 1).map((chapter) => (
            <Link
              key={chapter}
              to={bibleChapterPath(book.slug, chapter)}
              aria-label={chapterLabel(book, chapter)}
              className="rounded-lg border border-border bg-surface px-3 py-3 text-center text-sm font-semibold text-text transition hover:border-primary/40 hover:bg-primary/5"
            >
              {chapter}
            </Link>
          ))}
        </nav>

        {summarizedChapters.length > 0 && (
          <section aria-labelledby="book-highlights-heading" className="mx-auto mt-12 max-w-3xl">
            <h2 id="book-highlights-heading" className="font-display text-2xl font-bold text-primary mb-6">
              Capítulos destacados de {book.name}
            </h2>
            <ul className="space-y-4">
              {summarizedChapters.map(({ chapter, summary }) => (
                <li key={chapter}>
                  <Link
                    to={bibleChapterPath(book.slug, chapter)}
                    className="block rounded-xl border border-border bg-surface/80 p-5 transition hover:border-primary/40"
                  >
                    <h3 className="font-display text-lg font-semibold text-primary">{chapterLabel(book, chapter)}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-text-muted">{firstSentence(summary)}</p>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}

        {citingArticles.length > 0 && (
          <section aria-labelledby="book-articles-heading" className="mx-auto mt-12 max-w-3xl">
            <h2 id="book-articles-heading" className="font-display text-2xl font-bold text-primary mb-6">
              Estudios y guías sobre {book.name}
            </h2>
            <ul className="space-y-4">
              {citingArticles.map((a) => (
                <li key={`${a.pillar}/${a.slug}`}>
                  <Link
                    to={articlePath(a)}
                    className="block rounded-xl border border-border bg-surface/80 p-5 transition hover:border-primary/40"
                  >
                    <p className="font-display text-lg font-semibold text-primary">{a.title}</p>
                    <p className="mt-2 text-sm leading-relaxed text-text-muted">{a.description}</p>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}

        <div className="mt-12 flex flex-wrap justify-center gap-3">
          <Button asChild variant="outline" className="rounded-full">
            <Link to={SITE_ROUTES.bible}>← Índice de la Biblia</Link>
          </Button>
          <Button asChild className="rounded-full">
            <Link to={bibleChapterPath(book.slug, 1)}>
              {book.chapters === 1 ? `Leer ${book.name} →` : "Leer el capítulo 1 →"}
            </Link>
          </Button>
        </div>
      </SiteShell>
    </>
  );
}
