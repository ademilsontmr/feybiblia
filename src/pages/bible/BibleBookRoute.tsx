import { useParams } from "react-router-dom";
import { isBibleBookSlug } from "@/lib/bibleBooks";
import BibleBookPage from "@/pages/bible/BibleBookPage";
import ProtestantArticlePage from "@/pages/ProtestantArticlePage";

/** `/bible/:segment` — book index or pillar article (e.g. `/bible/how-to-read-the-bible-for-beginners`). */
export default function BibleBookRoute() {
  const { book } = useParams<{ book: string }>();
  if (isBibleBookSlug(book)) {
    return <BibleBookPage />;
  }
  return <ProtestantArticlePage />;
}
