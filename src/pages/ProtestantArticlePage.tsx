import { useLocation, useParams } from "react-router-dom";
import { Calendar, Clock } from "lucide-react";
import { Navbar } from "@/components/landing/Navbar";
import { Footer } from "@/components/landing/Footer";
import { PageSEO, articleJsonLd, faqPageJsonLd } from "@/components/seo/PageSEO";
import { PILLARS } from "@/lib/pillars";
import { getArticle, getArticlesByPillar } from "@/data/protestantArticles";
import { articlePath } from "@/data/articleTypes";
import { ArticleBody } from "@/components/content/ArticleBody";
import {
  ArticleBreadcrumbs,
  ArticleEditorialBox,
  ArticleFaqSection,
  ArticleSourcesSection,
  ArticleTableOfContents,
  ArticleUpdateBanner,
} from "@/components/content/ArticleEeat";
import {
  articleBreadcrumbs,
  getArticleFaq,
  getArticleSources,
  getArticleUpdateNote,
  getArticleUpdated,
  getTocFromArticle,
} from "@/lib/articleEeat";
import { Link } from "react-router-dom";
import NotFound from "@/pages/NotFound";

export default function ProtestantArticlePage() {
  const { slug } = useParams<{ slug: string }>();
  const { pathname } = useLocation();
  const pillarMeta = PILLARS.find((p) => pathname.startsWith(`${p.path}/`));
  const pillar = pillarMeta?.id;
  if (!pillar || !slug) return <NotFound />;

  const article = getArticle(pillar, slug);
  if (!article || !pillarMeta) return <NotFound />;

  const path = articlePath(article);
  const related = getArticlesByPillar(pillar).filter((a) => a.slug !== slug).slice(0, 3);
  const updated = getArticleUpdated(article);
  const updateNote = getArticleUpdateNote(article);
  const toc = getTocFromArticle(article);
  const faq = getArticleFaq(article);
  const sources = getArticleSources(article);
  const breadcrumbs = articleBreadcrumbs(pillarMeta, article.title);

  const jsonLd = [
    articleJsonLd({
      headline: article.title,
      description: article.description,
      path,
      datePublished: article.published,
      dateModified: updated,
    }),
    faqPageJsonLd(faq),
  ];

  return (
    <>
      <PageSEO
        title={`${article.title} | Faith&Bible`}
        description={article.description}
        path={path}
        ogType="article"
        jsonLd={jsonLd}
      />
      <div className="min-h-screen bg-background">
        <Navbar />
        <article className="mx-auto max-w-6xl px-4 py-10">
          <ArticleBreadcrumbs items={breadcrumbs} />

          <header className="mb-6 max-w-3xl">
            <div className="mb-4 flex flex-wrap items-center gap-4 text-sm text-text-muted">
              <span className="rounded-full bg-accent/10 px-3 py-1 text-xs font-medium text-accent">
                {pillarMeta.navLabel}
              </span>
              <span className="flex items-center gap-1">
                <Calendar className="h-4 w-4" />
                {new Date(article.published).toLocaleDateString("en-US", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </span>
              <span className="flex items-center gap-1">
                <Clock className="h-4 w-4" />
                {article.readMinutes} min read
              </span>
            </div>
            <h1 className="font-display text-3xl font-bold text-text md:text-4xl mb-4">{article.title}</h1>
            <p className="text-xl leading-relaxed text-text-muted">{article.description}</p>
          </header>

          <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_220px] lg:gap-12">
            <div className="min-w-0 max-w-3xl">
              <ArticleEditorialBox published={article.published} updated={updated} />
              <ArticleUpdateBanner updated={updated} note={updateNote} />
              <ArticleBody blocks={article.blocks} />
              <ArticleFaqSection items={faq} />
              <ArticleSourcesSection sources={sources} />

              {related.length > 0 && (
                <aside className="mt-14 border-t border-border pt-10">
                  <h2 className="font-display text-xl font-bold text-primary mb-4">More in this section</h2>
                  <ul className="space-y-2">
                    {related.map((r) => (
                      <li key={r.slug}>
                        <Link to={articlePath(r)} className="text-accent hover:underline">
                          {r.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </aside>
              )}
            </div>

            <aside className="hidden lg:block">
              <div className="sticky top-24">
                <ArticleTableOfContents items={toc} />
              </div>
            </aside>
          </div>

          <div className="mt-8 border-t border-border pt-6 lg:hidden">
            <ArticleTableOfContents items={toc} />
          </div>
        </article>
        <Footer />
      </div>
    </>
  );
}
