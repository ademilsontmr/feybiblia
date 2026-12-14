import { Link, useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { ChevronLeft, ChevronRight, Loader2 } from "lucide-react";
import { SiteShell } from "@/components/layout/SiteShell";
import { PageSEO, breadcrumbJsonLd } from "@/components/seo/PageSEO";
import { bibleChapterDescription, bibleChapterJsonLd } from "@/lib/structuredData";
import { BibleBreadcrumbs } from "@/components/bible/BibleBreadcrumbs";
import { Button } from "@/components/ui/button";
import { ShareButtons, SharePanel } from "@/components/content/ShareButtons";
import { fetchBibleChapter } from "@/lib/bibleApi";
import { getBibleBook, testamentLabel } from "@/lib/bibleBooks";
import { bibleChapterPageKeywords } from "@/lib/sitePageKeywords";
import { bibleBookPath, bibleChapterPath } from "@/lib/bibleReferenceLink";
import { SITE_ROUTES } from "@/lib/siteNav";
import { chapterLabel, getChapterExtras, pickQuotedVerse, verseAnchorId } from "@/lib/chapterRefsData";
import { getArticleMeta } from "@/data/articleCatalog";
import { articlePath } from "@/data/articleTypes";
import NotFound from "@/pages/NotFound";
import type { BibleChapterResponse } from "@/lib/bibleApi";

/** Chapter text embedded in the prerendered HTML (#chapter-data), when it matches this page. */
function readEmbeddedChapter(bookSlug: string, chapter: number): BibleChapterResponse | undefined {
  if (typeof document === "undefined") return undefined;
  const el = document.getElementById("chapter-data");
  if (!el?.textContent) return undefined;
  try {
    const parsed = JSON.parse(el.textContent) as { book: string; chapter: number; data: BibleChapterResponse };
    return parsed.book === bookSlug && parsed.chapter === chapter ? parsed.data : undefined;
  } catch {
    return undefined;
  }
}

export default function BibleChapterPage() {
  const { book: bookSlug, chapter: chapterParam } = useParams<{ book: string; chapter: string }>();
  const book = bookSlug ? getBibleBook(bookSlug) : undefined;
  const chapterNumber = chapterParam ? parseInt(chapterParam, 10) : NaN;

  const valid = Boolean(book) && Number.isFinite(chapterNumber) && chapterNumber >= 1 && chapterNumber <= (book?.chapters ?? 0);

  // Hooks run before any early return (rules of hooks).
  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: ["bible-chapter", book?.slug, chapterNumber],
    queryFn: () => fetchBibleChapter(book!, chapterNumber),
    enabled: valid,
    staleTime: 1000 * 60 * 60 * 24,
    initialData: () => (valid ? readEmbeddedChapter(book!.slug, chapterNumber) : undefined),
  });

  if (!book || !valid) {
    return <NotFound />;
  }

  const hasPrev = chapterNumber > 1;
  const hasNext = chapterNumber < book.chapters;
  const testament = testamentLabel(book.testament);
  const path = bibleChapterPath(book.slug, chapterNumber);
  const extras = getChapterExtras(book.slug, chapterNumber);
  const label = chapterLabel(book, chapterNumber);
  const quoted = pickQuotedVerse(data?.verses, extras);
  const featured = quoted?.featured ? quoted : undefined;
  const citingArticles = extras.articles.flatMap((a) => getArticleMeta(a.pillar, a.slug) ?? []);
  const description = bibleChapterDescription(label, quoted, data?.verses.length);

  return (
    <>
      <PageSEO
        title={`${label} — Reina-Valera 1909 | Fe y Biblia`}
        description={description}
        path={path}
        keywords={bibleChapterPageKeywords(book, chapterNumber)}
        ogType="article"
        imageTitle={`${label} — Reina-Valera 1909`}
        jsonLd={[
          bibleChapterJsonLd(book, chapterNumber, {
            path,
            bookPath: bibleBookPath(book.slug),
            description,
            verseCount: data?.verses.length,
            label,
            abstract: extras.summary,
          }),
          breadcrumbJsonLd([
            { name: "Inicio", path: "/" },
            { name: "Santa Biblia", path: "/biblia" },
            { name: book.name, path: bibleBookPath(book.slug) },
            { name: `Capítulo ${chapterNumber}`, path },
          ]),
        ]}
      />
      <SiteShell mainClassName="mx-auto w-full max-w-3xl px-4 py-10 md:py-14">
        <BibleBreadcrumbs
          items={[
            { label: "Inicio", to: "/" },
            { label: "Biblia", to: SITE_ROUTES.bible },
            { label: book.name, to: bibleBookPath(book.slug) },
            { label: `Capítulo ${chapterNumber}` },
          ]}
        />

        <header className="mb-8 text-center">
          <h1 className="font-display text-2xl font-bold text-primary md:text-3xl">
            {label}
          </h1>
          <p className="mt-2 text-sm text-text-muted">
            {testament}
            {data ? ` · ${data.verses.length} versículos · ${data.translation}` : ""}
          </p>
          <ShareButtons
            path={bibleChapterPath(book.slug, chapterNumber)}
            text={`${label} — Biblia Reina-Valera 1909`}
            label={`Compartir ${label}`}
            className="mt-3 justify-center"
          />
        </header>

        {isLoading && (
          <div className="flex flex-col items-center gap-3 py-16 text-text-muted">
            <Loader2 className="h-10 w-10 animate-spin text-primary" aria-hidden />
            <p>Cargando las Escrituras…</p>
          </div>
        )}

        {isError && (
          <div className="rounded-xl border border-error/30 bg-error/5 p-6 text-center">
            <p className="text-sm text-text">No pudimos cargar este capítulo. Revisa tu conexión e inténtalo de nuevo.</p>
            <Button type="button" variant="outline" className="mt-4 rounded-full" onClick={() => refetch()}>
              Reintentar
            </Button>
          </div>
        )}

        {extras.summary && (
          <section aria-labelledby="chapter-summary-heading" className="mb-8">
            <h2 id="chapter-summary-heading" className="font-display text-xl font-bold text-primary">
              Resumen de {label}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-text">{extras.summary}</p>
          </section>
        )}

        {featured && (
          <aside aria-labelledby="featured-verse-heading" className="mb-8 rounded-2xl border border-primary/20 bg-primary/5 p-6">
            <h2 id="featured-verse-heading" className="text-xs font-semibold uppercase tracking-widest text-primary">
              Versículo destacado de {label}
            </h2>
            <blockquote className="mt-3">
              <p className="font-display text-lg leading-relaxed text-text md:text-xl">&ldquo;{featured.text}&rdquo;</p>
              <footer className="mt-3 text-sm font-semibold text-accent">
                <a href={`#${verseAnchorId(featured.verse)}`} className="hover:underline">
                  {label}:{featured.verse}
                </a>{" "}
                (RV1909)
              </footer>
            </blockquote>
            <ShareButtons
              path={bibleChapterPath(book.slug, chapterNumber)}
              text={`“${featured.text}” — ${label}:${featured.verse} (RV1909)`}
              subject={`${label}:${featured.verse}`}
              label="Compartir este versículo"
              className="-ml-1.5 mt-3"
            />
          </aside>
        )}

        {data && (
          <article className="rounded-2xl border border-border bg-surface p-6 md:p-8 shadow-soft">
            <h2 className="sr-only">Texto de {label} (Reina-Valera 1909)</h2>
            {data.verses.map((v) => (
              <p key={v.verse} id={verseAnchorId(v.verse)} className="mb-4 scroll-mt-24 whitespace-pre-line text-base leading-relaxed text-text">
                <sup className="mr-1.5 font-bold text-accent">{v.verse}</sup>
                {v.text}
              </p>
            ))}
          </article>
        )}

        {data && (
          <SharePanel
            heading={`Comparte ${label} con alguien que necesite leerlo hoy.`}
            path={bibleChapterPath(book.slug, chapterNumber)}
            text={`${label} — Biblia Reina-Valera 1909`}
            label={`Compartir ${label}`}
          />
        )}

        {citingArticles.length > 0 && (
          <section aria-labelledby="chapter-articles-heading" className="mt-12">
            <h2 id="chapter-articles-heading" className="font-display text-2xl font-bold text-primary mb-6">
              Artículos que citan {label}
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

        <nav
          aria-label="Navegación entre capítulos"
          className="mt-10 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-8"
        >
          {hasPrev ? (
            <Button asChild variant="outline" className="rounded-full">
              <Link to={bibleChapterPath(book.slug, chapterNumber - 1)}>
                <ChevronLeft className="mr-1 h-4 w-4" />
                Capítulo {chapterNumber - 1}
              </Link>
            </Button>
          ) : (
            <span />
          )}
          <Button asChild variant="ghost" className="rounded-full">
            <Link to={bibleBookPath(book.slug)}>Todos los capítulos</Link>
          </Button>
          {hasNext ? (
            <Button asChild className="rounded-full">
              <Link to={bibleChapterPath(book.slug, chapterNumber + 1)}>
                Capítulo {chapterNumber + 1}
                <ChevronRight className="ml-1 h-4 w-4" />
              </Link>
            </Button>
          ) : (
            <span />
          )}
        </nav>
      </SiteShell>
    </>
  );
}
