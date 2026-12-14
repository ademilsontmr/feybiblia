import { lazy, Suspense, useEffect } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, useLocation, useNavigate } from "react-router-dom";
import { canonicalPathname } from "@/lib/site";
import { HelmetProvider } from "react-helmet-async";
import { SiteHead } from "./components/SiteHead";
import Index from "./pages/Index";
import { PILLARS } from "@/lib/pillars";

/**
 * Route chunks. Each loader is used by React.lazy and by preloadRoute(), which main.tsx awaits before the
 * first render: the prerendered HTML then swaps straight to the finished page instead of flashing the
 * empty Suspense fallback while the chunk downloads.
 */
const loaders = {
  quiz: () => import("./pages/QuizPage"),
  checkout: () => import("./pages/CheckoutPage"),
  resultado: () => import("./pages/ResultadoPage"),
  paymentSuccess: () => import("./pages/PaymentSuccessPage"),
  pillarHub: () => import("./pages/PillarHubPage"),
  article: () => import("./pages/ProtestantArticlePage"),
  legacyBlog: () =>
    import("./pages/LegacyBlogRedirect").then((m) => ({ default: m.LegacyBlogRedirect })),
  terms: () => import("./pages/TermsOfUse"),
  privacy: () => import("./pages/PrivacyPolicy"),
  contact: () => import("./pages/Contact"),
  donate: () => import("./pages/DonatePage"),
  about: () => import("./pages/AboutPage"),
  editorialTeam: () => import("./pages/EditorialTeamPage"),
  dailyVerse: () => import("./pages/DailyVersePage"),
  randomVerse: () => import("./pages/RandomBibleVersePage"),
  versesHub: () => import("./pages/BibleVersesHubPage"),
  bibleIndex: () => import("./pages/bible/BibleIndexPage"),
  bibleChapter: () => import("./pages/bible/BibleChapterPage"),
  bibleBook: () => import("./pages/bible/BibleBookRoute"),
  blog: () => import("./pages/BlogPage"),
  notFound: () => import("./pages/NotFound"),
};

const STATIC_ROUTE_LOADERS: Record<string, keyof typeof loaders> = {
  "/test": "quiz",
  "/pago": "checkout",
  "/pago-exitoso": "paymentSuccess",
  "/resultados-del-test": "resultado",
  "/biblia": "bibleIndex",
  "/blog": "blog",
  "/terminos": "terms",
  "/privacidad": "privacy",
  "/contacto": "contact",
  "/donar": "donate",
  "/acerca-de": "about",
  "/equipo-editorial": "editorialTeam",
  "/versiculo-biblico-del-dia": "dailyVerse",
  "/versiculo-aleatorio": "randomVerse",
  "/versiculos-biblicos": "versesHub",
};

/** Loads the chunk the current URL renders (mirrors <Routes> below). The home page is in the main bundle. */
export function preloadRoute(pathname: string): Promise<unknown> {
  const p = pathname.replace(/\/+$/, "") || "/";
  if (p === "/") return Promise.resolve();
  let key: keyof typeof loaders | undefined = STATIC_ROUTE_LOADERS[p];
  if (!key) {
    if (/^\/biblia\/[^/]+\/[^/]+$/.test(p)) key = "bibleChapter";
    else if (/^\/biblia\/[^/]+$/.test(p)) key = "bibleBook";
    else if (/^\/blog\/[^/]+$/.test(p)) key = "legacyBlog";
    else {
      const pillar = PILLARS.find((x) => x.id !== "biblia" && (p === x.path || p.startsWith(`${x.path}/`)));
      key = pillar ? (p === pillar.path ? "pillarHub" : "article") : "notFound";
    }
  }
  return loaders[key]();
}

const QuizPage = lazy(loaders.quiz);
const CheckoutPage = lazy(loaders.checkout);
const ResultadoPage = lazy(loaders.resultado);
const PaymentSuccessPage = lazy(loaders.paymentSuccess);
const PillarHubPage = lazy(loaders.pillarHub);
const ProtestantArticlePage = lazy(loaders.article);
const LegacyBlogRedirect = lazy(loaders.legacyBlog);
const TermsOfUse = lazy(loaders.terms);
const PrivacyPolicy = lazy(loaders.privacy);
const Contact = lazy(loaders.contact);
const DonatePage = lazy(loaders.donate);
const AboutPage = lazy(loaders.about);
const EditorialTeamPage = lazy(loaders.editorialTeam);
const DailyVersePage = lazy(loaders.dailyVerse);
const RandomBibleVersePage = lazy(loaders.randomVerse);
const BibleVersesHubPage = lazy(loaders.versesHub);
const BibleIndexPage = lazy(loaders.bibleIndex);
const BibleChapterPage = lazy(loaders.bibleChapter);
const BibleBookRoute = lazy(loaders.bibleBook);
const BlogPage = lazy(loaders.blog);
const NotFound = lazy(loaders.notFound);

const queryClient = new QueryClient();

function ScrollToTop() {
  const { pathname, search } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname, search]);

  return null;
}

/** Keep address bar URL aligned with canonical / og:url (trailing slash on routes). */
function CanonicalTrailingSlash() {
  const { pathname, search, hash } = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const target = canonicalPathname(pathname);
    if (target !== pathname) {
      navigate({ pathname: target, search, hash }, { replace: true });
    }
  }, [pathname, search, hash, navigate]);

  return null;
}

const App = () => (
  <HelmetProvider>
    <SiteHead />
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <CanonicalTrailingSlash />
          <ScrollToTop />
          <Suspense fallback={<div className="min-h-screen bg-background" />}>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/test" element={<QuizPage />} />
            <Route path="/pago" element={<CheckoutPage />} />
            <Route path="/pago-exitoso" element={<PaymentSuccessPage />} />
            <Route path="/resultados-del-test" element={<ResultadoPage />} />

            <Route path="/biblia" element={<BibleIndexPage />} />
            <Route path="/biblia/:book/:chapter" element={<BibleChapterPage />} />
            <Route path="/biblia/:book" element={<BibleBookRoute />} />

            {PILLARS.filter((p) => p.id !== "biblia").map((pillar) => (
              <Route key={pillar.id} path={pillar.path} element={<PillarHubPage />} />
            ))}
            {PILLARS.filter((p) => p.id !== "biblia").map((pillar) => (
              <Route
                key={`${pillar.id}-article`}
                path={`${pillar.path}/:slug`}
                element={<ProtestantArticlePage />}
              />
            ))}

            <Route path="/blog" element={<BlogPage />} />
            <Route path="/blog/:slug" element={<LegacyBlogRedirect />} />

            <Route path="/terminos" element={<TermsOfUse />} />
            <Route path="/privacidad" element={<PrivacyPolicy />} />
            <Route path="/contacto" element={<Contact />} />
            <Route path="/donar" element={<DonatePage />} />
            <Route path="/acerca-de" element={<AboutPage />} />
            <Route path="/equipo-editorial" element={<EditorialTeamPage />} />
            <Route path="/versiculo-biblico-del-dia" element={<DailyVersePage />} />
            <Route path="/versiculo-aleatorio" element={<RandomBibleVersePage />} />
            <Route path="/versiculos-biblicos" element={<BibleVersesHubPage />} />

            <Route path="*" element={<NotFound />} />
          </Routes>
          </Suspense>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  </HelmetProvider>
);

export default App;
