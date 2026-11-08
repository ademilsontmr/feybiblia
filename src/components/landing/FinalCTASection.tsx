import { Link } from "react-router-dom";
import { BookOpen, ChevronRight, Cross } from "lucide-react";
import { QUIZ_CTA, SITE_ROUTES } from "@/lib/siteNav";

export function FinalCTASection() {
  return (
    <section className="px-4 py-16 md:py-24">
      <div className="mx-auto max-w-3xl">
        <div className="rounded-3xl border border-border bg-surface p-8 text-center shadow-soft md:p-12">
          <div className="mx-auto mb-7 flex h-16 w-16 items-center justify-center rounded-full bg-primary text-gold shadow-soft">
            <Cross className="h-8 w-8" strokeWidth={2.25} />
          </div>

          <h2 className="font-display text-3xl font-bold text-primary md:text-4xl">
            Put the Holy Bible at the center
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-text-muted">
            Explore 66 books, daily devotionals, and Protestant study guides—or take our optional
            faith quiz when you want a personal check-in.
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              to={SITE_ROUTES.bible}
              className="inline-flex h-14 items-center gap-2 rounded-full bg-primary px-10 text-lg font-semibold text-button-text shadow-soft transition hover:bg-button-hover"
            >
              <BookOpen className="h-5 w-5" />
              Open Holy Bible
            </Link>
            <Link
              to={QUIZ_CTA.to}
              state={{ startFresh: true }}
              className="inline-flex h-14 items-center gap-2 rounded-full border border-border px-8 text-base font-semibold text-primary transition hover:bg-secondary"
            >
              Faith quiz
              <ChevronRight className="h-5 w-5" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
