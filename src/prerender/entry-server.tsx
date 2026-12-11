/**
 * SSR entry for build-time prerender of React pages (home, pillar hubs, /biblia, verse tools, static pages,
 * Bible book indexes): the static HTML is the page the reader gets, with the same head and JSON-LD.
 * Bundled by vite.ssr.config.ts so CJS-only deps (react-helmet-async) load under Node.
 */
import type { ReactElement } from "react";
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom/server";
import { Routes, Route } from "react-router-dom";
import { HelmetProvider, type HelmetServerState } from "react-helmet-async";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { TooltipProvider } from "@/components/ui/tooltip";
import Index from "@/pages/Index";
import AboutPage from "@/pages/AboutPage";
import EditorialTeamPage from "@/pages/EditorialTeamPage";
import TermsOfUse from "@/pages/TermsOfUse";
import PrivacyPolicy from "@/pages/PrivacyPolicy";
import Contact from "@/pages/Contact";
import DonatePage from "@/pages/DonatePage";
import QuizPage from "@/pages/QuizPage";
import BlogPage from "@/pages/BlogPage";
import BibleBookPage from "@/pages/bible/BibleBookPage";
import BibleIndexPage from "@/pages/bible/BibleIndexPage";
import PillarHubPage from "@/pages/PillarHubPage";
import DailyVersePage from "@/pages/DailyVersePage";
import RandomBibleVersePage from "@/pages/RandomBibleVersePage";
import BibleVersesHubPage from "@/pages/BibleVersesHubPage";
import { PILLARS } from "@/lib/pillars";
import { listBibleBooks } from "@/lib/bibleBooks";
import { bibleBookPath } from "@/lib/bibleReferenceLink";
import { SITE_ROUTES } from "@/lib/siteNav";

export type SsrPage = {
  path: string;
  bodyHtml: string;
  /** Helmet-generated head tags (title, meta, link, JSON-LD) with data-rh attributes. */
  headHtml: string;
};

function staticRoutes(): [string, ReactElement][] {
  return [
    ["/", <Index />],
    [SITE_ROUTES.about, <AboutPage />],
    [SITE_ROUTES.editorialTeam, <EditorialTeamPage />],
    [SITE_ROUTES.terms, <TermsOfUse />],
    [SITE_ROUTES.privacy, <PrivacyPolicy />],
    [SITE_ROUTES.contact, <Contact />],
    [SITE_ROUTES.donate, <DonatePage />],
    [SITE_ROUTES.quiz, <QuizPage />],
    [SITE_ROUTES.blog, <BlogPage />],
    [SITE_ROUTES.bible, <BibleIndexPage />],
    [SITE_ROUTES.dailyVerse, <DailyVersePage />],
    [SITE_ROUTES.randomVerse, <RandomBibleVersePage />],
    ["/versiculos-biblicos", <BibleVersesHubPage />],
    ...PILLARS.filter((p) => p.id !== "biblia").map((p): [string, ReactElement] => [p.path, <PillarHubPage />]),
  ];
}

function bookRoutes(): [string, ReactElement][] {
  return listBibleBooks().map((book) => [
    bibleBookPath(book.slug),
    <Routes>
      <Route path="/biblia/:book" element={<BibleBookPage />} />
    </Routes>,
  ]);
}

function renderOne(path: string, element: ReactElement): SsrPage {
  const helmetContext: { helmet?: HelmetServerState } = {};
  const bodyHtml = renderToString(
    <HelmetProvider context={helmetContext}>
      <QueryClientProvider client={new QueryClient()}>
        <TooltipProvider>
          <StaticRouter location={path}>{element}</StaticRouter>
        </TooltipProvider>
      </QueryClientProvider>
    </HelmetProvider>
  );
  const h = helmetContext.helmet;
  const headHtml = h
    ? [h.title.toString(), h.meta.toString(), h.link.toString(), h.script.toString()].join("\n")
    : "";
  return { path, bodyHtml, headHtml };
}

export function renderSsrPages(): { pages: SsrPage[]; failures: { path: string; error: string }[] } {
  const pages: SsrPage[] = [];
  const failures: { path: string; error: string }[] = [];
  for (const [path, element] of [...staticRoutes(), ...bookRoutes()]) {
    try {
      pages.push(renderOne(path, element));
    } catch (e) {
      failures.push({ path, error: e instanceof Error ? e.message : String(e) });
    }
  }
  return { pages, failures };
}
