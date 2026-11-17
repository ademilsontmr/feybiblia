import type { ProtestantArticle } from "@/data/articleTypes";
import { getArticle } from "@/data/protestantArticles";
import { getPillar, type PillarId } from "@/lib/pillars";

type CrossRef = { pillar: PillarId; slug: string };

const EXPLICIT: Partial<Record<string, CrossRef>> = {
  // Bible ↔ prayers & plans
  "bible/66-books-of-the-bible": { pillar: "bible-study", slug: "what-is-sola-scriptura" },
  "bible/how-to-read-the-bible-for-beginners": { pillar: "devotionals", slug: "one-year-bible-reading-plan" },
  "bible/bible-verses-about-anxiety-and-worry": { pillar: "prayers", slug: "prayer-for-anxiety-and-peace" },
  "bible/bible-verses-for-healing": { pillar: "prayers", slug: "prayer-for-healing-and-strength" },
  "bible/bible-verses-about-hope": { pillar: "devotionals", slug: "weekly-biblical-messages-for-life" },
  "bible/bible-verses-about-love": { pillar: "christian-living", slug: "bible-verses-about-marriage-and-love" },
  "bible/bible-verses-about-strength": { pillar: "prayers", slug: "prayers-to-strengthen-faith" },
  "bible/bible-verses-about-gods-promises": { pillar: "protestantism", slug: "what-is-the-gospel" },
  "bible/psalm-91-meaning": { pillar: "prayers", slug: "prayer-for-protection-and-safety" },
  "bible/psalm-121-meaning": { pillar: "prayers", slug: "prayer-for-protection-and-safety" },
  // Prayers ↔ Bible & living
  "prayers/prayer-for-anxiety-and-peace": { pillar: "bible", slug: "bible-verses-about-anxiety-and-worry" },
  "prayers/prayer-for-peace-and-sleep": { pillar: "bible", slug: "bible-verses-about-anxiety-and-worry" },
  "prayers/prayer-for-healing-and-strength": { pillar: "bible", slug: "bible-verses-for-healing" },
  "prayers/prayer-for-protection-and-safety": { pillar: "bible-study", slug: "armor-of-god-ephesians-6" },
  "prayers/prayer-for-family-unity": { pillar: "christian-living", slug: "christian-family-life-biblical-guide" },
  "prayers/prayers-to-strengthen-faith": { pillar: "christian-living", slug: "growing-faith-in-hard-seasons" },
  "prayers/prayer-of-gratitude-and-thanksgiving": { pillar: "devotionals", slug: "daily-bible-verse-habit" },
  "prayers/lords-prayer-meaning": { pillar: "bible-study", slug: "book-of-john-study-guide" },
  "prayers/morning-prayer-to-start-the-day": { pillar: "devotionals", slug: "daily-bible-verse-habit" },
  "prayers/prayer-for-finances": { pillar: "christian-living", slug: "everyday-discipleship-christian-life" },
  // Devotionals ↔ Bible
  "devotionals/one-year-bible-reading-plan": { pillar: "bible", slug: "how-to-read-the-bible-for-beginners" },
  "devotionals/90-day-new-testament-devotional": { pillar: "bible-study", slug: "book-of-john-study-guide" },
  "devotionals/daily-bible-verse-habit": { pillar: "prayers", slug: "morning-prayer-to-start-the-day" },
  "devotionals/daily-bible-verse-guide": { pillar: "bible", slug: "how-to-read-the-bible-for-beginners" },
  "protestantism/who-founded-protestantism": { pillar: "devotionals", slug: "daily-bible-verse-guide" },
  "devotionals/bible-verse-of-the-day": { pillar: "prayers", slug: "morning-prayer-to-start-the-day" },
  "devotionals/random-vs-daily-bible-verse": { pillar: "bible-study", slug: "how-to-study-a-bible-passage" },
  "devotionals/evening-devotional-reflection": { pillar: "prayers", slug: "prayer-for-peace-and-sleep" },
  "devotionals/daily-reflection-messages-scripture": { pillar: "bible", slug: "bible-verses-about-hope" },
  "devotionals/weekly-biblical-messages-for-life": { pillar: "bible-study", slug: "fruit-of-the-spirit-study" },
  // Bible study ↔ Bible & Protestantism
  "bible-study/what-is-sola-scriptura": { pillar: "protestantism", slug: "five-solas-explained" },
  "bible-study/how-to-study-bible-by-book": { pillar: "devotionals", slug: "one-year-bible-reading-plan" },
  "bible-study/book-of-john-study-guide": { pillar: "bible", slug: "how-to-read-the-bible-for-beginners" },
  "bible-study/psalm-23-meaning": { pillar: "prayers", slug: "prayer-for-anxiety-and-peace" },
  "bible-study/philippians-4-13-meaning": { pillar: "prayers", slug: "prayer-for-anxiety-and-peace" },
  "bible-study/armor-of-god-ephesians-6": { pillar: "prayers", slug: "prayer-for-protection-and-safety" },
  "bible-study/fruit-of-the-spirit-study": { pillar: "christian-living", slug: "everyday-discipleship-christian-life" },
  "bible-study/chapter-by-chapter-bible-study-method": { pillar: "bible", slug: "66-books-of-the-bible" },
  "bible-study/how-to-study-a-bible-passage": { pillar: "devotionals", slug: "daily-bible-verse-habit" },
  "bible-study/topical-bible-study-themes": { pillar: "bible", slug: "bible-verses-about-hope" },
  "bible-study/major-bible-characters-study-guide": { pillar: "bible", slug: "66-books-of-the-bible" },
  // Protestantism ↔ study & gospel life
  "protestantism/what-is-the-gospel": { pillar: "bible", slug: "how-to-read-the-bible-for-beginners" },
  "protestantism/five-solas-explained": { pillar: "bible-study", slug: "what-is-sola-scriptura" },
  "protestantism/calvinism-vs-arminianism": { pillar: "bible-study", slug: "how-to-study-a-bible-passage" },
  "protestantism/what-is-protestantism": { pillar: "bible", slug: "66-books-of-the-bible" },
  "protestantism/protestant-vs-catholic-key-differences": { pillar: "bible-study", slug: "what-is-sola-scriptura" },
  "protestantism/protestant-reformation-history-guide": { pillar: "bible-study", slug: "what-is-sola-scriptura" },
  "protestantism/counter-reformation-council-of-trent": {
    pillar: "protestantism",
    slug: "protestant-vs-catholic-key-differences",
  },
  "protestantism/martin-luther-reformation-timeline": { pillar: "protestantism", slug: "who-founded-protestantism" },
  "protestantism/key-reformation-leaders-beyond-luther": { pillar: "bible-study", slug: "major-bible-characters-study-guide" },
  "protestantism/core-protestant-doctrines": { pillar: "devotionals", slug: "weekly-biblical-messages-for-life" },
  "protestantism/main-protestant-denominations-explained": { pillar: "christian-living", slug: "everyday-discipleship-christian-life" },
  "protestantism/baptist-methodist-lutheran-differences": { pillar: "christian-living", slug: "christian-marriage-biblical-principles" },
  // Christian living ↔ prayers & Bible
  "christian-living/faith-and-mental-health": { pillar: "prayers", slug: "prayer-for-anxiety-and-peace" },
  "christian-living/growing-faith-in-hard-seasons": { pillar: "prayers", slug: "prayers-to-strengthen-faith" },
  "christian-living/christian-marriage-biblical-principles": { pillar: "prayers", slug: "prayer-for-family-unity" },
  "christian-living/christian-family-life-biblical-guide": { pillar: "prayers", slug: "prayer-for-family-unity" },
  "christian-living/teaching-kids-the-bible-at-home": { pillar: "bible", slug: "how-to-read-the-bible-for-beginners" },
  "christian-living/everyday-discipleship-christian-life": { pillar: "devotionals", slug: "daily-bible-verse-habit" },
  "christian-living/biblical-wisdom-for-relationships": { pillar: "prayers", slug: "prayer-for-family-unity" },
  "christian-living/bible-verses-about-marriage-and-love": { pillar: "prayers", slug: "prayer-for-family-unity" },
  "christian-living/bible-verses-about-forgiveness": { pillar: "bible", slug: "bible-verses-about-gods-promises" },
  "christian-living/bible-verses-for-grief": { pillar: "prayers", slug: "prayer-for-healing-and-strength" },
};

const PILLAR_DEFAULT: Record<PillarId, CrossRef> = {
  bible: { pillar: "bible-study", slug: "how-to-study-bible-by-book" },
  prayers: { pillar: "bible", slug: "bible-verses-about-gods-promises" },
  devotionals: { pillar: "bible", slug: "how-to-read-the-bible-for-beginners" },
  "bible-study": { pillar: "bible", slug: "66-books-of-the-bible" },
  protestantism: { pillar: "bible-study", slug: "what-is-sola-scriptura" },
  "christian-living": { pillar: "prayers", slug: "lords-prayer-meaning" },
};

export type CrossPillarSuggestion = {
  article: ProtestantArticle;
  pillarLabel: string;
  pillarPath: string;
};

export function getCrossPillarSuggestion(article: ProtestantArticle): CrossPillarSuggestion | undefined {
  const key = `${article.pillar}/${article.slug}`;
  let ref: CrossRef | undefined = EXPLICIT[key];
  if (!ref || ref.pillar === article.pillar) {
    ref = PILLAR_DEFAULT[article.pillar as PillarId];
  }
  if (!ref || ref.pillar === article.pillar) return undefined;
  if (ref.slug === article.slug) return undefined;

  const cross = getArticle(ref.pillar, ref.slug);
  if (!cross) return undefined;
  const pillarMeta = getPillar(ref.pillar);
  return {
    article: cross,
    pillarLabel: pillarMeta?.navLabel ?? ref.pillar,
    pillarPath: pillarMeta?.path ?? `/${ref.pillar}`,
  };
}
