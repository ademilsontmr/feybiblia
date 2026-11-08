import { useCallback, useState } from "react";
import { Link } from "react-router-dom";
import { RefreshCw } from "lucide-react";
import { Navbar } from "@/components/landing/Navbar";
import { Footer } from "@/components/landing/Footer";
import { PageSEO } from "@/components/seo/PageSEO";
import { getRandomVerse } from "@/data/scriptureVerses";
import { Button } from "@/components/ui/button";

export default function RandomBibleVersePage() {
  const [verse, setVerse] = useState(() => getRandomVerse());

  const pickNew = useCallback(() => {
    setVerse(getRandomVerse());
  }, []);

  return (
    <>
      <PageSEO
        title="Random Bible Verse | Faith&Bible"
        description="Discover a random Scripture verse from the Protestant Bible for prayer, meditation, or memorization."
        path="/random-bible-verse"
      />
      <div className="min-h-screen bg-background">
        <Navbar />
        <main className="mx-auto max-w-2xl px-4 py-12 md:py-16 text-center">
          <p className="text-xs font-semibold uppercase tracking-widest text-primary">Scripture</p>
          <h1 className="font-display mt-2 text-3xl font-bold text-text">Random Bible verse</h1>
          <p className="mt-2 text-sm text-text-muted">Tap below for another passage from God&apos;s Word.</p>

          <blockquote className="mt-10 rounded-2xl border border-border bg-surface p-8 shadow-soft">
            <p className="font-display text-xl leading-relaxed text-text md:text-2xl">&ldquo;{verse.text}&rdquo;</p>
            <footer className="mt-6 text-base font-semibold text-accent">
              {verse.reference} ({verse.translation})
            </footer>
          </blockquote>

          <Button type="button" onClick={pickNew} className="mt-8 rounded-full">
            <RefreshCw className="mr-2 h-4 w-4" />
            New random verse
          </Button>

          <p className="mt-6">
            <Link to="/daily-verse" className="text-sm text-accent hover:underline">
              See today&apos;s daily verse →
            </Link>
          </p>
        </main>
        <Footer />
      </div>
    </>
  );
}
