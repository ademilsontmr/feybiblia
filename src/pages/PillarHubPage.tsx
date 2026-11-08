import { Link, useLocation } from "react-router-dom";
import { BookOpen, ChevronRight } from "lucide-react";
import { Navbar } from "@/components/landing/Navbar";
import { Footer } from "@/components/landing/Footer";
import { PageSEO } from "@/components/seo/PageSEO";
import { PILLARS, getPillarByPath, type PillarId } from "@/lib/pillars";
import { getArticlesByPillar } from "@/data/protestantArticles";
import { articlePath } from "@/data/articleTypes";
import NotFound from "@/pages/NotFound";

const ICONS: Record<PillarId, typeof BookOpen> = {
  bible: BookOpen,
  prayers: BookOpen,
  devotionals: BookOpen,
  "bible-study": BookOpen,
  protestantism: BookOpen,
  "christian-living": BookOpen,
};

export default function PillarHubPage() {
  const { pathname } = useLocation();
  const pillar = getPillarByPath(pathname);
  if (!pillar) return <NotFound />;

  const articles = getArticlesByPillar(pillar.id);
  const Icon = ICONS[pillar.id];

  return (
    <>
      <PageSEO
        title={pillar.seoTitle}
        description={pillar.seoDescription}
        path={pillar.path}
        jsonLd={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: pillar.h1,
          description: pillar.seoDescription,
          url: `https://faithandbible.com${pillar.path}`,
          inLanguage: "en-US",
        }}
      />
      <div className="min-h-screen bg-background">
        <Navbar />
        <section className="bg-gradient-to-b from-accent/10 to-background py-16">
          <div className="container mx-auto px-4 max-w-3xl text-center">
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
          </div>
        </section>

        <section className="container mx-auto px-4 py-14 max-w-4xl">
          <h2 className="font-display text-2xl font-bold text-primary mb-8">Guides & articles</h2>
          <div className="grid gap-5 sm:grid-cols-2">
            {articles.map((article) => (
              <article
                key={article.slug}
                className="rounded-2xl border border-border bg-surface p-6 shadow-sm transition hover:shadow-soft"
              >
                <p className="text-xs font-semibold uppercase tracking-wide text-accent mb-2">
                  {article.readMinutes} min read
                </p>
                <h3 className="font-display text-xl font-semibold text-primary mb-2">
                  <Link to={articlePath(article)} className="hover:underline">
                    {article.title}
                  </Link>
                </h3>
                <p className="text-sm text-text-muted line-clamp-3 mb-4">{article.description}</p>
                <Link
                  to={articlePath(article)}
                  className="inline-flex items-center gap-1 text-sm font-semibold text-accent hover:underline"
                >
                  Read article
                  <ChevronRight className="h-4 w-4" />
                </Link>
              </article>
            ))}
          </div>
        </section>

        <section className="border-t border-border bg-background-muted/40 py-12">
          <div className="container mx-auto px-4 max-w-4xl">
            <h2 className="font-display text-lg font-semibold text-primary mb-4">Explore all pillars</h2>
            <ul className="flex flex-wrap gap-2">
              {PILLARS.filter((p) => p.id !== pillar.id).map((p) => (
                <li key={p.id}>
                  <Link
                    to={p.path}
                    className="rounded-full border border-border bg-surface px-4 py-2 text-sm font-medium text-foreground/80 hover:border-primary hover:text-primary"
                  >
                    {p.navLabel}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <Footer />
      </div>
    </>
  );
}
