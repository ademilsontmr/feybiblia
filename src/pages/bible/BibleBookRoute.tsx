import { useParams } from "react-router-dom";
import { isBibleBookSlug } from "@/lib/bibleBooks";
import BibleBookPage from "@/pages/bible/BibleBookPage";
import ProtestantArticlePage from "@/pages/ProtestantArticlePage";

/** `/biblia/:segment` — book index or pillar article (e.g. `/biblia/como-leer-la-biblia-para-principiantes`). */
export default function BibleBookRoute() {
  const { book } = useParams<{ book: string }>();
  if (isBibleBookSlug(book)) {
    return <BibleBookPage />;
  }
  return <ProtestantArticlePage />;
}
