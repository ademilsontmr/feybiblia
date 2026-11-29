import { Link } from "react-router-dom";
import { RefreshCw } from "lucide-react";
import { Navbar } from "@/components/landing/Navbar";
import { Footer } from "@/components/landing/Footer";
import { PageSEO, faqPageJsonLd } from "@/components/seo/PageSEO";
import { ArticleFaqSection } from "@/components/content/ArticleEeat";
import { DAILY_VERSE_PAGE_FAQS } from "@/data/bibleVersePageFaqs";
import { getStaticPageKeywords } from "@/lib/sitePageKeywords";
import { getDailyVerse } from "@/data/scriptureVerses";
import { Button } from "@/components/ui/button";
import { ReadScriptureChapterLink } from "@/components/scripture/ReadScriptureChapterLink";
import { parseScriptureReference } from "@/lib/bibleReferenceLink";

export default function DailyVersePage() {
  const verse = getDailyVerse();
  const chapterLink = parseScriptureReference(verse.reference);
  const today = new Date().toLocaleDateString("es", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <>
      <PageSEO
        title="Versículo del día | Fe y Biblia"
        description="El versículo del día de hoy para orar y meditar, en la Reina-Valera 1909 (RV1909), con guías sobre hábitos, meditación y el centro de versículos bíblicos."
        path="/versiculo-del-dia"
        keywords={getStaticPageKeywords("/versiculo-del-dia")}
        jsonLd={faqPageJsonLd(DAILY_VERSE_PAGE_FAQS)}
      />
      <div className="min-h-screen bg-background">
        <Navbar />
        <main id="contenido" className="mx-auto max-w-2xl px-4 py-12 md:py-16 text-center">
          <p className="text-xs font-semibold uppercase tracking-widest text-primary">Versículo del día</p>
          <h1 className="font-display mt-2 text-3xl font-bold text-text">El versículo bíblico de hoy</h1>
          <p className="mt-2 text-sm text-text-muted">{today}</p>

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

          <MotionLinkRow />

          <section className="mt-14 text-left" aria-labelledby="daily-verse-guides">
            <h2 id="daily-verse-guides" className="font-display text-lg font-semibold text-text">
              Profundiza con guías sobre el versículo del día
            </h2>
            <ul className="mt-4 space-y-2 text-sm text-text-muted">
              <li>
                <Link to="/devocionales/guia-del-versiculo-diario" className="text-accent hover:underline">
                  Versículo del día: guía completa
                </Link>
                {" — significado, ritmo y versículos por tema."}
              </li>
              <li>
                <Link to="/devocionales/versiculo-biblico-del-dia" className="text-accent hover:underline">
                  Versículo bíblico del día: oración y meditación
                </Link>
                {" — un método de cuatro pasos al estilo lectio."}
              </li>
              <li>
                <Link to="/devocionales/versiculo-aleatorio-vs-versiculo-diario" className="text-accent hover:underline">
                  Versículo aleatorio vs. versículo del día
                </Link>
                {" — cuándo usar cada herramienta."}
              </li>
              <li>
                <Link to="/versiculos-biblicos" className="text-accent hover:underline">
                  Centro de versículos bíblicos
                </Link>
                {" — temas, Salmos y mucho más por descubrir."}
              </li>
            </ul>
          </section>

          <div className="mt-14 text-left">
            <ArticleFaqSection items={DAILY_VERSE_PAGE_FAQS} />
          </div>
        </main>
        <Footer />
      </div>
    </>
  );
}

function MotionLinkRow() {
  return (
    <div className="mt-10 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
      <Button asChild variant="outline" className="rounded-full">
        <Link to="/versiculo-aleatorio">
          <RefreshCw className="mr-2 h-4 w-4" />
          Versículo aleatorio
        </Link>
      </Button>
      <Button asChild className="rounded-full">
        <Link to="/biblia">Leer más en la Santa Biblia</Link>
      </Button>
    </div>
  );
}
