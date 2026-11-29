import { Link } from "react-router-dom";
import { Calendar, RefreshCw, Sparkles } from "lucide-react";
import { SiteShell } from "@/components/layout/SiteShell";
import { PageSEO, faqPageJsonLd } from "@/components/seo/PageSEO";
import { ArticleFaqSection } from "@/components/content/ArticleEeat";
import { BIBLE_VERSES_HUB_FAQS } from "@/data/bibleVersePageFaqs";
import { Button } from "@/components/ui/button";
import {
  BIBLE_VERSES_HUB_PATH,
  BIBLE_VERSES_TOPIC_LINKS,
  BIBLE_VERSES_PSALM_LINKS,
} from "@/lib/bibleVersesNav";
import { getStaticPageKeywords } from "@/lib/sitePageKeywords";
import { SITE_ROUTES } from "@/lib/siteNav";
import { absoluteUrl } from "@/lib/site";

export default function BibleVersesHubPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Versículos de la Biblia",
    description:
      "Versículo del día, versículo bíblico aleatorio y guías de versículos de la Biblia por tema: esperanza, fortaleza, ansiedad, sanidad y más.",
    url: absoluteUrl(BIBLE_VERSES_HUB_PATH),
    inLanguage: "es",
  };

  return (
  <>
    <PageSEO
      title="Versículos de la Biblia: versículo del día, aleatorio y por tema | Fe y Biblia"
      description="Versículo del día, generador de versículos bíblicos aleatorios y guías protestantes seleccionadas: esperanza, fortaleza, ansiedad, sanidad, promesas y Salmos."
      path={BIBLE_VERSES_HUB_PATH}
      keywords={getStaticPageKeywords(BIBLE_VERSES_HUB_PATH)}
      jsonLd={[jsonLd, faqPageJsonLd(BIBLE_VERSES_HUB_FAQS)]}
    />
    <SiteShell mainClassName="mx-auto w-full max-w-5xl px-4 py-10 md:py-14">
      <header className="mb-10 text-center">
        <p className="text-xs font-semibold uppercase tracking-widest text-accent">Descubre las Escrituras</p>
        <h1 className="font-display mt-2 text-3xl font-bold text-primary md:text-4xl">Versículos de la Biblia</h1>
        <p className="mx-auto mt-3 max-w-2xl text-text-muted leading-relaxed">
          Comienza con el pasaje de hoy o con un versículo aleatorio sorpresa, y luego explora guías por tema
          basadas en la Biblia Reina-Valera 1909 (RV1909).
        </p>
      </header>

      <section className="mb-12 grid gap-4 sm:grid-cols-2">
        <VerseToolCard
          to={SITE_ROUTES.dailyVerse}
          icon={Calendar}
          title="Versículo del día"
          text="Un nuevo pasaje de las Escrituras cada día para orar, escribir en tu diario y compartir."
          cta="Ver el versículo de hoy"
        />
        <VerseToolCard
          to={SITE_ROUTES.randomVerse}
          icon={RefreshCw}
          title="Versículo bíblico aleatorio"
          text="Deja que Dios te sorprenda: ideal para comenzar a meditar o memorizar."
          cta="Obtener un versículo aleatorio"
        />
      </section>

      <section className="mb-12">
        <h2 className="font-display mb-4 text-xl font-semibold text-text">Versículos de la Biblia por tema</h2>
        <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {BIBLE_VERSES_TOPIC_LINKS.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="rounded-xl border border-border bg-surface px-4 py-3 text-sm font-medium text-foreground shadow-soft transition hover:border-accent/40 hover:text-primary"
            >
              {item.label}
            </Link>
          ))}
        </div>
      </section>

      <section className="mb-12">
        <h2 className="font-display mb-4 text-xl font-semibold text-text">Guías del versículo del día</h2>
        <p className="mb-4 max-w-2xl text-sm text-text-muted leading-relaxed">
          Artículos extensos para quienes buscan y para nuevos creyentes: acompaña el versículo de hoy con oración,
          buenos hábitos y la herramienta de versículo aleatorio.
        </p>
        <ul className="grid gap-2 sm:grid-cols-2">
          {[
            { to: "/devocionales/guia-del-versiculo-diario", label: "Versículo del día: guía completa" },
            { to: "/devocionales/versiculo-biblico-del-dia", label: "Versículo bíblico del día: ora y medita" },
            { to: "/devocionales/versiculo-aleatorio-vs-versiculo-diario", label: "Versículo aleatorio vs. versículo del día" },
            { to: "/devocionales/habito-de-versiculo-diario", label: "Crea el hábito del versículo diario" },
          ].map((item) => (
            <li key={item.to}>
              <Link
                to={item.to}
                className="block rounded-xl border border-border bg-surface px-4 py-3 text-sm font-medium text-foreground shadow-soft transition hover:border-accent/40 hover:text-primary"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="mb-12">
        <h2 className="font-display mb-4 text-xl font-semibold text-text">Guías de los Salmos</h2>
        <ul className="space-y-2">
          {BIBLE_VERSES_PSALM_LINKS.map((item) => (
            <li key={item.to}>
              <Link to={item.to} className="text-accent hover:underline">
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="rounded-2xl border border-border bg-gradient-to-br from-primary/5 to-accent/5 p-8 text-center">
        <Sparkles className="mx-auto h-8 w-8 text-accent" aria-hidden />
        <h2 className="font-display mt-3 text-xl font-bold text-primary">Lee capítulo por capítulo</h2>
        <p className="mt-2 text-sm text-text-muted">
          Los versículos por tema apuntan a Cristo; lee libros completos en línea en la Santa Biblia (66 libros, RV1909).
        </p>
        <Button asChild className="mt-5 rounded-full">
          <Link to={SITE_ROUTES.bible}>Abrir la Santa Biblia</Link>
        </Button>
      </section>

      <ArticleFaqSection items={BIBLE_VERSES_HUB_FAQS} />
    </SiteShell>
  </>
  );
}

function VerseToolCard({
  to,
  icon: Icon,
  title,
  text,
  cta,
}: {
  to: string;
  icon: typeof Calendar;
  title: string;
  text: string;
  cta: string;
}) {
  return (
    <div className="flex h-full flex-col rounded-2xl border border-border bg-surface p-6 shadow-soft">
      <Icon className="h-8 w-8 text-primary" aria-hidden />
      <h2 className="font-display mt-4 text-lg font-semibold text-text">{title}</h2>
      <p className="mt-2 flex-1 text-sm text-text-muted leading-relaxed">{text}</p>
      <Button asChild variant="outline" className="mt-5 w-full rounded-full">
        <Link to={to}>{cta}</Link>
      </Button>
    </div>
  );
}
