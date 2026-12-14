import { Link, useLocation } from "react-router-dom";
import { BookOpen, ChevronRight } from "lucide-react";
import { Navbar } from "@/components/landing/Navbar";
import { Footer } from "@/components/landing/Footer";
import { PageSEO, breadcrumbJsonLd, faqPageJsonLd } from "@/components/seo/PageSEO";
import { collectionPageJsonLd } from "@/lib/structuredData";
import { BibleBreadcrumbs } from "@/components/bible/BibleBreadcrumbs";
import { PILLARS, getPillarByPath, type PillarId } from "@/lib/pillars";
import { getArticleMetasByPillar as getArticlesByPillar, getArticleMeta as getArticle, PILLAR_HUB_FAQ } from "@/data/articleCatalog";
import { articlePath } from "@/data/articleTypes";
import { PILLAR_TOPICS } from "@/data/pillarTopics";
import { ArticleFaqSection } from "@/components/content/ArticleEeat";
import NotFound from "@/pages/NotFound";
import { linkTo } from "@/lib/site";

const ICONS: Record<PillarId, typeof BookOpen> = {
  biblia: BookOpen,
  oraciones: BookOpen,
  devocionales: BookOpen,
  "estudio-biblico": BookOpen,
  protestantismo: BookOpen,
  "vida-cristiana": BookOpen,
};

export default function PillarHubPage() {
  const { pathname } = useLocation();
  const pillar = getPillarByPath(pathname);
  if (!pillar) return <NotFound />;

  const articles = getArticlesByPillar(pillar.id);
  const topics = PILLAR_TOPICS[pillar.id] ?? [];
  /** Guides that already have an h3 card title on this page (a guide can sit under several topics). */
  const headedSlugs = new Set<string>();
  const Icon = ICONS[pillar.id];
  const hubFaq = PILLAR_HUB_FAQ[pillar.id] ?? [];

  const crumbs = [
    { name: "Inicio", path: "/" },
    { name: pillar.navLabel, path: pillar.path },
  ];

  return (
    <>
      <PageSEO
        title={pillar.seoTitle}
        description={pillar.seoDescription}
        keywords={pillar.keywords}
        path={pillar.path}
        jsonLd={[
          collectionPageJsonLd({
            title: pillar.seoTitle,
            description: pillar.seoDescription,
            path: pillar.path,
            keywords: pillar.keywords,
            listName: `Guías de ${pillar.h1}`,
            items: articles.map((a) => ({ name: a.title, path: articlePath(a) })),
            crumbs,
          }),
          breadcrumbJsonLd(crumbs),
          ...(hubFaq.length ? [faqPageJsonLd(hubFaq.slice(0, 4), pillar.path)] : []),
        ]}
      />
      <div className="min-h-screen bg-background">
        <Navbar />
        <main id="contenido">
        <section className="bg-gradient-to-b from-accent/10 to-background py-16">
          <div className="container mx-auto px-4 max-w-3xl text-center">
            <BibleBreadcrumbs items={[{ label: "Inicio", to: "/" }, { label: pillar.navLabel }]} />
            {pillar.badge && (
              <span className="inline-block mb-4 rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                {pillar.badge}
              </span>
            )}
            <div className="mb-6 flex justify-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10">
                <Icon className="h-7 w-7 text-primary" />
              </div>
            </div>
            <h1 className="font-display text-4xl md:text-5xl font-bold text-primary mb-4">
              {pillar.h1}
            </h1>
            <p className="text-lg text-text-muted leading-relaxed">{pillar.intro}</p>
            <p className="mt-4 text-sm text-text-muted leading-relaxed">{pillar.seoDescription}</p>
          </div>
        </section>

        {topics.map((topic) => {
          const topicArticles = topic.articleSlugs
            .map((slug) => getArticle(pillar.id, slug))
            .filter((a): a is NonNullable<typeof a> => Boolean(a));
          if (!topicArticles.length) return null;
          return (
            <section
              key={topic.id}
              className="container mx-auto max-w-4xl border-b border-border px-4 py-12 last:border-b-0"
            >
              <header className="mb-8">
                <h2 className="font-display text-2xl font-bold text-primary">{topic.title}</h2>
                <p className="mt-2 text-text-muted leading-relaxed">{topic.description}</p>
              </header>
              <div className="grid gap-5 sm:grid-cols-2">
                {topicArticles.map((article) => {
                  const TitleTag = headedSlugs.has(article.slug) ? "p" : "h3";
                  headedSlugs.add(article.slug);
                  return (
                  <article
                    key={article.slug}
                    className="rounded-2xl border border-border bg-surface p-6 shadow-sm transition hover:shadow-soft"
                  >
                    <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-accent">
                      {article.readMinutes} min de lectura
                    </p>
                    <TitleTag className="font-display mb-2 text-xl font-semibold text-primary">
                      <Link to={articlePath(article)} className="hover:underline">
                        {article.title}
                      </Link>
                    </TitleTag>
                    <p className="mb-4 line-clamp-3 text-sm text-text-muted">{article.description}</p>
                    <Link
                      to={articlePath(article)}
                      className="inline-flex items-center gap-1 text-sm font-semibold text-accent hover:underline"
                    >
                      Leer la guía
                      <ChevronRight className="h-4 w-4" />
                    </Link>
                  </article>
                  );
                })}
              </div>
            </section>
          );
        })}

        {hubFaq.length > 0 && (
          <section className="container mx-auto max-w-3xl px-4 py-12">
            <ArticleFaqSection items={hubFaq.slice(0, 4)} />
          </section>
        )}

        <section className="border-t border-border bg-background-muted/40 py-12">
          <div className="container mx-auto px-4 max-w-4xl">
            <h2 className="font-display text-lg font-semibold text-primary mb-4">Explora todos los pilares</h2>
            <ul className="flex flex-wrap gap-2">
              {PILLARS.filter((p) => p.id !== pillar.id).map((p) => (
                <li key={p.id}>
                  <Link
                    to={linkTo(p.path)}
                    className="rounded-full border border-border bg-surface px-4 py-2 text-sm font-medium text-foreground/80 hover:border-primary hover:text-primary"
                  >
                    {p.navLabel}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        </main>

        <Footer />
      </div>
    </>
  );
}
