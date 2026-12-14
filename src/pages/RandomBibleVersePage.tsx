import { useCallback, useState } from "react";
import { Link } from "react-router-dom";
import { RefreshCw } from "lucide-react";
import { Navbar } from "@/components/landing/Navbar";
import { Footer } from "@/components/landing/Footer";
import { PageSEO, faqPageJsonLd, breadcrumbJsonLd } from "@/components/seo/PageSEO";
import { webPageJsonLd } from "@/lib/structuredData";
import { BibleBreadcrumbs } from "@/components/bible/BibleBreadcrumbs";
import { RANDOM_VERSE_PAGE as PAGE } from "@/data/verseToolPages";

const crumbs = [
  { name: "Inicio", path: "/" },
  { name: "Versículos bíblicos", path: "/versiculos-biblicos" },
  { name: PAGE.crumb, path: PAGE.path },
];
import { ArticleFaqSection } from "@/components/content/ArticleEeat";
import { RANDOM_VERSE_PAGE_FAQS } from "@/data/bibleVersePageFaqs";
import { getStaticPageKeywords } from "@/lib/sitePageKeywords";
import { getRandomVerse } from "@/data/scriptureVerses";
import { Button } from "@/components/ui/button";
import { ShareButtons } from "@/components/content/ShareButtons";
import { ReadScriptureChapterLink } from "@/components/scripture/ReadScriptureChapterLink";
import { parseScriptureReference } from "@/lib/bibleReferenceLink";
import { SITE_ROUTES } from "@/lib/siteNav";

export default function RandomBibleVersePage() {
  const [verse, setVerse] = useState(() => getRandomVerse());
  const chapterLink = parseScriptureReference(verse.reference);

  const pickNew = useCallback(() => {
    setVerse(getRandomVerse());
  }, []);

  return (
    <>
      <PageSEO
        title={PAGE.title}
        description={PAGE.description}
        path={PAGE.path}
        keywords={getStaticPageKeywords(PAGE.path)}
        jsonLd={[
          webPageJsonLd({ title: PAGE.title, description: PAGE.description, path: PAGE.path, hasBreadcrumb: true }),
          breadcrumbJsonLd(crumbs),
          faqPageJsonLd(RANDOM_VERSE_PAGE_FAQS, PAGE.path),
        ]}
      />
      <div className="min-h-screen bg-background">
        <Navbar />
        <main id="contenido" className="mx-auto max-w-2xl px-4 py-12 md:py-16 text-center">
          <BibleBreadcrumbs items={crumbs.map((c, i) => ({ label: c.name, to: i < crumbs.length - 1 ? c.path : undefined }))} />
          <p className="text-xs font-semibold uppercase tracking-widest text-primary">Escrituras</p>
          <h1 className="font-display mt-2 text-3xl font-bold text-text">{PAGE.h1}</h1>
          <p className="mx-auto mt-2 max-w-xl text-sm text-text-muted">{PAGE.lead}</p>

          <blockquote className="mt-10 rounded-2xl border border-border bg-surface p-8 shadow-soft">
            <p className="font-display text-xl leading-relaxed text-text md:text-2xl">&ldquo;{verse.text}&rdquo;</p>
            <footer className="mt-6 text-base font-semibold text-accent">
              {chapterLink ? (
                <Link to={chapterLink.chapterPath} className="hover:underline">
                  {verse.reference}
                </Link>
              ) : (
                verse.reference
              )}{" "}
              ({verse.translation})
            </footer>
            <div className="mt-4 flex justify-center">
              <ReadScriptureChapterLink reference={verse.reference} variant="button" />
            </div>
          </blockquote>

          <ShareButtons
            path={PAGE.path}
            text={`“${verse.text}” — ${verse.reference} (${verse.translation})`}
            subject="Un versículo de la Biblia"
            label="Compartir este versículo"
            className="mt-4 justify-center"
          />

          <Button type="button" onClick={pickNew} className="mt-8 rounded-full">
            <RefreshCw className="mr-2 h-4 w-4" />
            Nuevo versículo aleatorio
          </Button>

          <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
            <Button asChild variant="outline" className="rounded-full">
              <Link to={SITE_ROUTES.dailyVerse}>Versículo del día de hoy</Link>
            </Button>
            <Button asChild className="rounded-full">
              <Link to={SITE_ROUTES.bible}>Santa Biblia</Link>
            </Button>
          </div>

          <p className="mt-10 text-sm text-text-muted">
            <Link to="/devocionales/versiculo-aleatorio-vs-versiculo-diario/" className="text-accent hover:underline">
              Versículo aleatorio vs. versículo del día
            </Link>
            {" · "}
            <Link to="/versiculos-biblicos/" className="text-accent hover:underline">
              Centro de versículos bíblicos
            </Link>
          </p>

          <div className="mt-14 text-left">
            <ArticleFaqSection items={RANDOM_VERSE_PAGE_FAQS} />
          </div>
        </main>
        <Footer />
      </div>
    </>
  );
}
