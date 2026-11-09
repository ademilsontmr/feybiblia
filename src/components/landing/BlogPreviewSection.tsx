import { Link } from "react-router-dom";
import { BookOpen } from "lucide-react";
import { PROTESTANT_ARTICLES } from "@/data/protestantArticles";
import { articlePath } from "@/data/articleTypes";
import { getPillar } from "@/lib/pillars";

const featuredSlugs = [
  "66-books-of-the-bible",
  "lords-prayer-meaning",
  "what-is-protestantism",
  "one-year-bible-reading-plan",
  "book-of-john-study-guide",
  "faith-and-mental-health",
];

const featured = featuredSlugs
  .map((slug) => PROTESTANT_ARTICLES.find((a) => a.slug === slug))
  .filter(Boolean);

export function BlogPreviewSection() {
  return (
    <section className="px-4 py-16 md:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-border bg-secondary/70 px-4 py-1.5 text-sm text-primary">
            <BookOpen className="h-4 w-4" />
            Popular guides
          </div>
          <h2 className="font-display text-3xl font-bold text-primary md:text-4xl">
            Protestant teaching people search for
          </h2>
          <p className="mt-3 text-text-muted">
            High-intent topics for Google and Bing—Bible overview, prayer, Reformation faith, and
            daily discipleship.
          </p>
        </div>

        <div className="mb-10 text-center">
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-5 py-2.5 text-sm font-semibold text-primary hover:border-primary"
          >
            View all {PROTESTANT_ARTICLES.length} guides on the blog
          </Link>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((post) => {
            if (!post) return null;
            const pillar = getPillar(post.pillar);
            return (
              <article
                key={post.slug}
                className="overflow-hidden rounded-2xl border border-border bg-surface shadow-sm transition hover:-translate-y-0.5 hover:shadow-soft"
              >
                <div className="flex h-28 items-center justify-center border-b border-border bg-primary/5">
                  <BookOpen className="h-9 w-9 text-primary" strokeWidth={1.5} />
                </div>
                <div className="p-5">
                  <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-accent">
                    {pillar?.navLabel}
                  </p>
                  <h3 className="font-display text-xl font-semibold leading-snug text-primary">
                    <Link to={articlePath(post)} className="hover:underline">
                      {post.title}
                    </Link>
                  </h3>
                  <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-text-muted">
                    {post.description}
                  </p>
                  <Link
                    to={articlePath(post)}
                    className="mt-4 inline-flex text-sm font-semibold text-accent hover:underline"
                  >
                    Read article →
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
