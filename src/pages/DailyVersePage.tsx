import { Link } from "react-router-dom";
import { RefreshCw } from "lucide-react";
import { Navbar } from "@/components/landing/Navbar";
import { Footer } from "@/components/landing/Footer";
import { PageSEO, faqPageJsonLd, breadcrumbJsonLd } from "@/components/seo/PageSEO";
import { webPageJsonLd } from "@/lib/structuredData";
import { BibleBreadcrumbs } from "@/components/bible/BibleBreadcrumbs";
import { DAILY_VERSE_PAGE as PAGE, DAILY_VERSE_REFLECTION } from "@/data/verseToolPages";
import { ArticleFaqSection } from "@/components/content/ArticleEeat";
import { DAILY_VERSE_PAGE_FAQS } from "@/data/bibleVersePageFaqs";
import { getStaticPageKeywords } from "@/lib/sitePageKeywords";
import { getDailyVerse } from "@/data/scriptureVerses";
import { Button } from "@/components/ui/button";
import { ShareButtons, SharePanel } from "@/components/content/ShareButtons";
import { ReadScriptureChapterLink } from "@/components/scripture/ReadScriptureChapterLink";
import { parseScriptureReference } from "@/lib/bibleReferenceLink";

export default function DailyVersePage() {
  const verse = getDailyVerse();
  const chapterLink = parseScriptureReference(verse.reference);
  const now = new Date();
  const isoDate = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
  const crumbs = [
    { name: "Inicio", path: "/" },
    { name: "Versículos bíblicos", path: "/versiculos-biblicos" },
    { name: PAGE.crumb, path: PAGE.path },
  ];
  const today = now.toLocaleDateString("es", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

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
          faqPageJsonLd(DAILY_VERSE_PAGE_FAQS, PAGE.path),
        ]}
      />
      <div className="min-h-screen bg-background">
        <Navbar />
        <main id="contenido" className="mx-auto max-w-2xl px-4 py-12 md:py-16 text-center">
          <BibleBreadcrumbs items={crumbs.map((c, i) => ({ label: c.name, to: i < crumbs.length - 1 ? c.path : undefined }))} />
          <p className="text-xs font-semibold uppercase tracking-widest text-primary">Versículo del día</p>
          <h1 className="font-display mt-2 text-3xl font-bold text-text">{PAGE.h1}</h1>
          <p className="mt-2 text-sm text-text-muted">
            <time dateTime={isoDate}>{today}</time>
          </p>
          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-text-muted">{PAGE.lead}</p>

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
            subject="Versículo del día"
            label="Compartir el versículo de hoy"
            className="mt-4 justify-center"
          />

          <MotionLinkRow />

          <section className="mt-14 text-left" aria-labelledby="daily-verse-reflection">
            <h2 id="daily-verse-reflection" className="font-display text-lg font-semibold text-text">
              Reflexión del versículo de hoy en tres pasos
            </h2>
            <ol className="mt-4 space-y-4">
              {DAILY_VERSE_REFLECTION.map((step) => (
                <li key={step.title} className="rounded-xl border border-border bg-surface p-5">
                  <h3 className="font-semibold text-text">{step.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-text-muted">{step.text}</p>
                </li>
              ))}
            </ol>
          </section>

          <section className="mt-14 text-left" aria-labelledby="daily-verse-guides">
            <h2 id="daily-verse-guides" className="font-display text-lg font-semibold text-text">
              Profundiza con guías sobre el versículo del día
            </h2>
            <ul className="mt-4 space-y-2 text-sm text-text-muted">
              <li>
                <Link to="/devocionales/guia-del-versiculo-diario/" className="text-accent hover:underline">
                  Versículo del día: guía completa
                </Link>
                {" — significado, ritmo y versículos por tema."}
              </li>
              <li>
                <Link to="/devocionales/versiculo-biblico-del-dia/" className="text-accent hover:underline">
                  Versículo bíblico del día: oración y meditación
                </Link>
                {" — un método de cuatro pasos al estilo lectio."}
              </li>
              <li>
                <Link to="/devocionales/versiculo-aleatorio-vs-versiculo-diario/" className="text-accent hover:underline">
                  Versículo aleatorio vs. versículo del día
                </Link>
                {" — cuándo usar cada herramienta."}
              </li>
              <li>
                <Link to="/devocionales/plan-de-lectura-biblica-2027/" className="text-accent hover:underline">
                  Plan de lectura bíblica 2027
                </Link>
                {" — toda la Biblia en un año, con enero día a día."}
              </li>
              <li>
                <Link to="/biblia/versiculos-biblicos-de-navidad/" className="text-accent hover:underline">
                  Textos bíblicos de Navidad
                </Link>
                {" — los versículos del nacimiento de Jesús, de Isaías a Lucas 2."}
              </li>
              <li>
                <Link to="/versiculos-biblicos/" className="text-accent hover:underline">
                  Centro de versículos bíblicos
                </Link>
                {" — temas, Salmos y mucho más por descubrir."}
              </li>
            </ul>
          </section>

          <SharePanel
            heading="Comparte el versículo de hoy con alguien que lo necesite."
            path={PAGE.path}
            text={`“${verse.text}” — ${verse.reference} (${verse.translation})`}
            subject="Versículo del día"
            label="Compartir el versículo de hoy"
          />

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
        <Link to="/versiculo-aleatorio/">
          <RefreshCw className="mr-2 h-4 w-4" />
          Versículo aleatorio
        </Link>
      </Button>
      <Button asChild className="rounded-full">
        <Link to="/biblia/">Leer más en la Santa Biblia</Link>
      </Button>
    </div>
  );
}
