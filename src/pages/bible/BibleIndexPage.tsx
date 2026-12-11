import { Link } from "react-router-dom";
import { BookOpen } from "lucide-react";
import { SiteShell } from "@/components/layout/SiteShell";
import { PageSEO, breadcrumbJsonLd } from "@/components/seo/PageSEO";
import { collectionPageJsonLd } from "@/lib/structuredData";
import { getPillar } from "@/lib/pillars";
import { BibleBreadcrumbs } from "@/components/bible/BibleBreadcrumbs";
import { Button } from "@/components/ui/button";
import { listBibleBooks, totalBibleChapters } from "@/lib/bibleBooks";
import { BIBLE_TRANSLATION_LABEL } from "@/data/bibleIndex";
import { getArticleMetasByPillar as getArticlesByPillar } from "@/data/articleCatalog";
import { articlePath } from "@/data/articleTypes";
import { bibleIndexPageKeywords } from "@/lib/sitePageKeywords";
import { bibleBookPath } from "@/lib/bibleReferenceLink";
import { SITE_ROUTES } from "@/lib/siteNav";

export default function BibleIndexPage() {
  const books = listBibleBooks();
  const oldTestament = books.filter((b) => b.testament === "old");
  const newTestament = books.filter((b) => b.testament === "new");
  const guides = getArticlesByPillar("biblia");
  const pillar = getPillar("biblia")!;
  const crumbs = [
    { name: "Inicio", path: "/" },
    { name: pillar.navLabel, path: SITE_ROUTES.bible },
  ];

  return (
    <>
      <PageSEO
        title={pillar.seoTitle}
        description={pillar.seoDescription}
        path={SITE_ROUTES.bible}
        keywords={bibleIndexPageKeywords()}
        jsonLd={[
          collectionPageJsonLd({
            title: pillar.seoTitle,
            description: pillar.seoDescription,
            path: SITE_ROUTES.bible,
            keywords: pillar.keywords,
            listName: "Los 66 libros de la Biblia (Reina-Valera 1909)",
            items: books.map((b) => ({ name: b.name, path: bibleBookPath(b.slug) })),
            crumbs,
          }),
          breadcrumbJsonLd(crumbs),
        ]}
      />
      <SiteShell mainClassName="mx-auto w-full max-w-6xl px-4 py-10 md:py-14">
        <BibleBreadcrumbs items={[{ label: "Inicio", to: "/" }, { label: pillar.navLabel }]} />
        <div className="mb-12 rounded-2xl border border-border bg-gradient-to-br from-primary/5 via-accent/5 to-background p-8 text-center shadow-soft">
          <ScriptureEyebrow />
          <h1 className="font-display text-3xl font-bold text-primary md:text-4xl">Santa Biblia completa</h1>
          <p className="mx-auto mt-4 max-w-3xl text-base leading-relaxed text-text-muted md:text-lg">
            Los {books.length} libros del canon protestante, con más de {totalBibleChapters()} capítulos en la{" "}
            <strong className="font-medium text-text">Reina-Valera 1909 ({BIBLE_TRANSLATION_LABEL})</strong>
            , organizados por testamento para la lectura, la consulta y el devocional diario.
          </p>
          <div className="mx-auto mt-8 grid max-w-md grid-cols-2 gap-4">
            <div className="rounded-xl border border-border bg-surface p-4">
              <p className="text-3xl font-bold text-primary">{books.length}</p>
              <p className="text-sm text-text-muted">Libros</p>
            </div>
            <div className="rounded-xl border border-border bg-surface p-4">
              <p className="text-3xl font-bold text-accent">{totalBibleChapters()}+</p>
              <p className="text-sm text-text-muted">Capítulos</p>
            </div>
          </div>
        </div>

        <BookGrid title={`Antiguo Testamento (${oldTestament.length} libros)`} books={oldTestament} />
        <BookGrid title={`Nuevo Testamento (${newTestament.length} libros)`} books={newTestament} className="mt-12" />

        {guides.length > 0 && (
          <section className="mt-14 rounded-2xl border border-border bg-surface p-8">
            <h2 className="font-display text-2xl font-bold text-primary">Guías bíblicas</h2>
            <p className="mt-2 text-sm text-text-muted">Artículos para ayudarte a leer y aplicar las Escrituras.</p>
            <ul className="mt-6 space-y-3">
              {guides.map((article) => (
                <li key={article.slug}>
                  <Link to={articlePath(article)} className="font-medium text-primary hover:underline">
                    {article.title}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}

        <div className="mt-12 text-center">
          <h2 className="font-display text-2xl font-bold text-primary">Comienza a leer hoy</h2>
          <p className="mt-2 text-text-muted">Elige un libro o empieza por el principio de las Escrituras.</p>
          <Button asChild className="mt-6 rounded-full">
            <Link to="/biblia/genesis/">Comienza con Génesis</Link>
          </Button>
        </div>
      </SiteShell>
    </>
  );
}

function ScriptureEyebrow() {
  return (
    <p className="mb-3 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-accent">
      <BookOpen className="h-4 w-4" aria-hidden />
      Escrituras
    </p>
  );
}

function BookGrid({
  title,
  books,
  className,
}: {
  title: string;
  books: ReturnType<typeof listBibleBooks>;
  className?: string;
}) {
  return (
    <section className={className}>
      <h2 className="mb-6 text-center font-display text-2xl font-bold text-primary md:text-3xl">{title}</h2>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 md:gap-4">
        {books.map((book) => (
          <Link
            key={book.slug}
            to={bibleBookPath(book.slug)}
            className="rounded-xl border border-border bg-surface p-4 text-center shadow-sm transition hover:border-primary/30 hover:shadow-md"
          >
            <h3 className="font-semibold text-text">{book.name}</h3>
            <p className="mt-1 text-sm text-text-muted">
              {book.chapters} {book.chapters === 1 ? "capítulo" : "capítulos"}
            </p>
          </Link>
        ))}
      </div>
    </section>
  );
}
