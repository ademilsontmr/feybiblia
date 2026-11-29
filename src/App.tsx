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

const QuizPage = lazy(() => import("./pages/QuizPage"));
const CheckoutPage = lazy(() => import("./pages/CheckoutPage"));
const ResultadoPage = lazy(() => import("./pages/ResultadoPage"));
const PaymentSuccessPage = lazy(() => import("./pages/PaymentSuccessPage"));
const PillarHubPage = lazy(() => import("./pages/PillarHubPage"));
const ProtestantArticlePage = lazy(() => import("./pages/ProtestantArticlePage"));
const LegacyBlogRedirect = lazy(() =>
  import("./pages/LegacyBlogRedirect").then((m) => ({ default: m.LegacyBlogRedirect }))
);
const TermsOfUse = lazy(() => import("./pages/TermsOfUse"));
const PrivacyPolicy = lazy(() => import("./pages/PrivacyPolicy"));
const Contact = lazy(() => import("./pages/Contact"));
const DonatePage = lazy(() => import("./pages/DonatePage"));
const AboutPage = lazy(() => import("./pages/AboutPage"));
const DailyVersePage = lazy(() => import("./pages/DailyVersePage"));
const RandomBibleVersePage = lazy(() => import("./pages/RandomBibleVersePage"));
const BibleVersesHubPage = lazy(() => import("./pages/BibleVersesHubPage"));
const BibleIndexPage = lazy(() => import("./pages/bible/BibleIndexPage"));
const BibleChapterPage = lazy(() => import("./pages/bible/BibleChapterPage"));
const BibleBookRoute = lazy(() => import("./pages/bible/BibleBookRoute"));
const BlogPage = lazy(() => import("./pages/BlogPage"));
const NotFound = lazy(() => import("./pages/NotFound"));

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
            <Route path="/versiculo-del-dia" element={<DailyVersePage />} />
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
