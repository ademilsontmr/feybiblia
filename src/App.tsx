import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import { SiteHead } from "./components/SiteHead";
import Index from "./pages/Index";
import QuizPage from "./pages/QuizPage";
import CheckoutPage from "./pages/CheckoutPage";
import ResultadoPage from "./pages/ResultadoPage";
import PaymentSuccessPage from "./pages/PaymentSuccessPage";
import PillarHubPage from "./pages/PillarHubPage";
import ProtestantArticlePage from "./pages/ProtestantArticlePage";
import { LegacyBlogRedirect } from "./pages/LegacyBlogRedirect";
import TermsOfUse from "./pages/TermsOfUse";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import Contact from "./pages/Contact";
import DonatePage from "./pages/DonatePage";
import AboutPage from "./pages/AboutPage";
import DailyVersePage from "./pages/DailyVersePage";
import RandomBibleVersePage from "./pages/RandomBibleVersePage";
import BibleVersesHubPage from "./pages/BibleVersesHubPage";
import BibleIndexPage from "./pages/bible/BibleIndexPage";
import BibleChapterPage from "./pages/bible/BibleChapterPage";
import BibleBookRoute from "./pages/bible/BibleBookRoute";
import BlogPage from "./pages/BlogPage";
import NotFound from "./pages/NotFound";
import { PILLARS } from "@/lib/pillars";

const queryClient = new QueryClient();

const App = () => (
  <HelmetProvider>
    <SiteHead />
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/quiz" element={<QuizPage />} />
            <Route path="/checkout" element={<CheckoutPage />} />
            <Route path="/payment-success" element={<PaymentSuccessPage />} />
            <Route path="/quiz-results" element={<ResultadoPage />} />
            <Route path="/resultado" element={<Navigate to="/quiz-results" replace />} />

            <Route path="/bible" element={<BibleIndexPage />} />
            <Route path="/bible/:book/:chapter" element={<BibleChapterPage />} />
            <Route path="/bible/:book" element={<BibleBookRoute />} />

            {PILLARS.filter((p) => p.id !== "bible").map((pillar) => (
              <Route key={pillar.id} path={pillar.path} element={<PillarHubPage />} />
            ))}
            {PILLARS.filter((p) => p.id !== "bible").map((pillar) => (
              <Route
                key={`${pillar.id}-article`}
                path={`${pillar.path}/:slug`}
                element={<ProtestantArticlePage />}
              />
            ))}

            <Route path="/blog" element={<BlogPage />} />
            <Route path="/blog/:slug" element={<LegacyBlogRedirect />} />

            <Route path="/terms" element={<TermsOfUse />} />
            <Route path="/privacy" element={<PrivacyPolicy />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/donate" element={<DonatePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/daily-verse" element={<DailyVersePage />} />
            <Route path="/random-bible-verse" element={<RandomBibleVersePage />} />
            <Route path="/bible-verses" element={<BibleVersesHubPage />} />
            <Route path="/termos" element={<Navigate to="/terms" replace />} />
            <Route path="/privacidade" element={<Navigate to="/privacy" replace />} />
            <Route path="/contato" element={<Navigate to="/contact" replace />} />

            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  </HelmetProvider>
);

export default App;
