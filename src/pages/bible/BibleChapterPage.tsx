import { Link, useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { ChevronLeft, ChevronRight, Loader2 } from "lucide-react";
import { SiteShell } from "@/components/layout/SiteShell";
import { PageSEO, breadcrumbJsonLd } from "@/components/seo/PageSEO";
import { bibleChapterDescription, bibleChapterJsonLd } from "@/lib/structuredData";
import { BibleBreadcrumbs } from "@/components/bible/BibleBreadcrumbs";
import { Button } from "@/components/ui/button";
import { fetchBibleChapter } from "@/lib/bibleApi";
import { getBibleBook, testamentLabel } from "@/lib/bibleBooks";
import { bibleChapterPageKeywords } from "@/lib/sitePageKeywords";
import { bibleBookPath, bibleChapterPath } from "@/lib/bibleReferenceLink";
import { SITE_ROUTES } from "@/lib/siteNav";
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
  const description = bibleChapterDescription(book.name, chapterNumber, data?.verses[0]?.text, data?.verses.length);

  return (
    <>
      <PageSEO
        title={`${book.name} ${chapterNumber} — Reina-Valera 1909 | Fe y Biblia`}
        description={description}
        path={path}
        keywords={bibleChapterPageKeywords(book, chapterNumber)}
        ogType="article"
        imageTitle={`${book.name} — Reina-Valera 1909`}
        jsonLd={[
          bibleChapterJsonLd(book, chapterNumber, {
            path,
            bookPath: bibleBookPath(book.slug),
            description,
            verseCount: data?.verses.length,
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
            {book.name} — Capítulo {chapterNumber}
          </h1>
          <p className="mt-2 text-sm text-text-muted">
            {testament}
            {data ? ` · ${data.verses.length} versículos · ${data.translation}` : ""}
          </p>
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

        {data && (
          <article className="rounded-2xl border border-border bg-surface p-6 md:p-8 shadow-soft">
            <h2 className="sr-only">Texto bíblico (RV1909)</h2>
            {data.verses.map((v) => (
              <p key={v.verse} className="mb-4 whitespace-pre-line text-base leading-relaxed text-text">
                <sup className="mr-1.5 font-bold text-accent">{v.verse}</sup>
                {v.text}
              </p>
            ))}
          </article>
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
