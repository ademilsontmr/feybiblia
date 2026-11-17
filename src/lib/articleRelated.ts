import type { ProtestantArticle } from "@/data/articleTypes";
import { getArticle, getArticlesByPillar } from "@/data/protestantArticles";
import { PILLAR_TOPICS } from "@/data/pillarTopics";
import type { PillarId } from "@/lib/pillars";

/** Curated “read next” graph per article (same pillar). */
const RELATED_SLUGS: Partial<Record<string, string[]>> = {
  "protestantism/protestant-reformation-history-guide": [
    "counter-reformation-council-of-trent",
    "martin-luther-reformation-timeline",
    "key-reformation-leaders-beyond-luther",
    "five-solas-explained",
    "what-is-protestantism",
    "protestant-vs-catholic-key-differences",
  ],
  "protestantism/counter-reformation-council-of-trent": [
    "protestant-reformation-history-guide",
    "martin-luther-reformation-timeline",
    "protestant-vs-catholic-key-differences",
    "five-solas-explained",
    "what-is-protestantism",
  ],
  "protestantism/martin-luther-reformation-timeline": [
    "who-founded-protestantism",
    "protestant-reformation-history-guide",
    "counter-reformation-council-of-trent",
    "key-reformation-leaders-beyond-luther",
    "five-solas-explained",
    "what-is-the-gospel",
  ],
  "protestantism/who-founded-protestantism": [
    "martin-luther-reformation-timeline",
    "what-is-protestantism",
    "protestant-reformation-history-guide",
    "key-reformation-leaders-beyond-luther",
    "protestant-vs-catholic-key-differences",
  ],
  "protestantism/key-reformation-leaders-beyond-luther": [
    "martin-luther-reformation-timeline",
    "protestant-reformation-history-guide",
    "main-protestant-denominations-explained",
    "five-solas-explained",
  ],
  "protestantism/what-is-protestantism": [
    "who-founded-protestantism",
    "five-solas-explained",
    "what-is-the-gospel",
    "protestant-vs-catholic-key-differences",
    "main-protestant-denominations-explained",
    "core-protestant-doctrines",
  ],
  "protestantism/five-solas-explained": [
    "what-is-the-gospel",
    "core-protestant-doctrines",
    "protestant-vs-catholic-key-differences",
    "what-is-protestantism",
  ],
  "protestantism/calvinism-vs-arminianism": [
    "reformed-calvinist-tradition-explained",
    "methodist-wesleyan-tradition-explained",
    "five-solas-explained",
    "what-is-the-gospel",
    "baptist-methodist-lutheran-differences",
  ],
  "protestantism/reformed-calvinist-tradition-explained": [
    "calvinism-vs-arminianism",
    "presbyterian-church-tradition-explained",
    "key-reformation-leaders-beyond-luther",
    "five-solas-explained",
  ],
  "protestantism/methodist-wesleyan-tradition-explained": [
    "calvinism-vs-arminianism",
    "holiness-movement-nazarene-wesleyan",
    "baptist-methodist-lutheran-differences",
    "main-protestant-denominations-explained",
  ],
  "protestantism/core-protestant-doctrines": [
    "what-is-the-gospel",
    "five-solas-explained",
    "protestant-vs-catholic-key-differences",
    "main-protestant-denominations-explained",
  ],
  "protestantism/main-protestant-denominations-explained": [
    "lutheran-church-tradition-explained",
    "reformed-calvinist-tradition-explained",
    "baptist-church-tradition-explained",
    "pentecostal-church-tradition-explained",
    "who-founded-protestantism",
    "baptist-methodist-lutheran-differences",
    "what-is-protestantism",
  ],
  "protestantism/baptist-methodist-lutheran-differences": [
    "calvinism-vs-arminianism",
    "main-protestant-denominations-explained",
    "what-is-protestantism",
    "what-is-the-gospel",
    "core-protestant-doctrines",
  ],
  "protestantism/what-is-the-gospel": [
    "five-solas-explained",
    "core-protestant-doctrines",
    "what-is-protestantism",
    "baptist-methodist-lutheran-differences",
  ],
  "protestantism/protestant-vs-catholic-key-differences": [
    "what-is-protestantism",
    "counter-reformation-council-of-trent",
    "five-solas-explained",
    "what-is-the-gospel",
    "core-protestant-doctrines",
    "protestant-reformation-history-guide",
  ],
  "bible/66-books-of-the-bible": [
    "how-to-read-the-bible-for-beginners",
    "bible-verses-about-gods-promises",
    "psalm-23-meaning",
    "bible-verses-about-strength",
  ],
  "bible/bible-verses-about-love": [
    "bible-verses-about-gods-promises",
    "bible-verses-about-hope",
    "psalm-91-meaning",
    "bible-verses-about-anxiety-and-worry",
  ],
  "bible/how-to-read-the-bible-for-beginners": [
    "66-books-of-the-bible",
    "bible-verses-about-hope",
    "bible-verses-about-anxiety-and-worry",
    "bible-verses-for-healing",
  ],
  "prayers/lords-prayer-meaning": [
    "morning-prayer-to-start-the-day",
    "prayer-for-anxiety-and-peace",
    "prayer-of-gratitude-and-thanksgiving",
    "prayers-to-strengthen-faith",
  ],
  "prayers/prayer-for-anxiety-and-peace": [
    "prayer-for-peace-and-sleep",
    "prayers-to-strengthen-faith",
    "morning-prayer-to-start-the-day",
    "lords-prayer-meaning",
  ],
  "devotionals/one-year-bible-reading-plan": [
    "daily-bible-verse-habit",
    "daily-bible-verse-guide",
    "90-day-new-testament-devotional",
    "evening-devotional-reflection",
    "weekly-biblical-messages-for-life",
  ],
  "devotionals/daily-bible-verse-guide": [
    "bible-verse-of-the-day",
    "random-vs-daily-bible-verse",
    "daily-bible-verse-habit",
    "morning-prayer-to-start-the-day",
  ],
  "devotionals/bible-verse-of-the-day": [
    "daily-bible-verse-guide",
    "random-vs-daily-bible-verse",
    "daily-bible-verse-habit",
    "evening-devotional-reflection",
  ],
  "devotionals/random-vs-daily-bible-verse": [
    "daily-bible-verse-guide",
    "bible-verse-of-the-day",
    "daily-bible-verse-habit",
    "one-year-bible-reading-plan",
  ],
  "devotionals/daily-bible-verse-habit": [
    "daily-bible-verse-guide",
    "bible-verse-of-the-day",
    "random-vs-daily-bible-verse",
    "one-year-bible-reading-plan",
  ],
  "bible-study/how-to-study-bible-by-book": [
    "chapter-by-chapter-bible-study-method",
    "book-of-john-study-guide",
    "how-to-study-a-bible-passage",
    "what-is-sola-scriptura",
  ],
  "bible-study/book-of-john-study-guide": [
    "how-to-study-bible-by-book",
    "what-is-sola-scriptura",
    "fruit-of-the-spirit-study",
    "how-to-study-a-bible-passage",
  ],
  "christian-living/christian-marriage-biblical-principles": [
    "bible-verses-about-marriage-and-love",
    "christian-family-life-biblical-guide",
    "biblical-wisdom-for-relationships",
    "bible-verses-about-forgiveness",
  ],
  "christian-living/faith-and-mental-health": [
    "growing-faith-in-hard-seasons",
    "biblical-wisdom-for-relationships",
    "everyday-discipleship-christian-life",
    "bible-verses-for-grief",
  ],
};

/** Flagship slugs when topic clusters are thin (same pillar only). */
const PILLAR_HUB_SLUGS: Record<PillarId, string[]> = {
  bible: [
    "66-books-of-the-bible",
    "how-to-read-the-bible-for-beginners",
    "bible-verses-about-anxiety-and-worry",
    "bible-verses-about-love",
    "bible-verses-for-healing",
    "bible-verses-about-hope",
    "psalm-91-meaning",
    "psalm-23-meaning",
    "bible-verses-about-gods-promises",
  ],
  prayers: [
    "lords-prayer-meaning",
    "morning-prayer-to-start-the-day",
    "prayer-for-anxiety-and-peace",
    "prayer-for-healing-and-strength",
    "prayer-for-family-unity",
    "prayer-of-gratitude-and-thanksgiving",
    "prayers-to-strengthen-faith",
    "prayer-for-peace-and-sleep",
  ],
  devotionals: [
    "daily-bible-verse-guide",
    "bible-verse-of-the-day",
    "random-vs-daily-bible-verse",
    "one-year-bible-reading-plan",
    "daily-bible-verse-habit",
    "90-day-new-testament-devotional",
    "evening-devotional-reflection",
    "daily-reflection-messages-scripture",
    "weekly-biblical-messages-for-life",
  ],
  "bible-study": [
    "how-to-study-bible-by-book",
    "book-of-john-study-guide",
    "what-is-sola-scriptura",
    "chapter-by-chapter-bible-study-method",
    "armor-of-god-ephesians-6",
    "psalm-23-meaning",
    "fruit-of-the-spirit-study",
  ],
  protestantism: [
    "who-founded-protestantism",
    "what-is-protestantism",
    "martin-luther-reformation-timeline",
    "protestant-vs-catholic-key-differences",
    "five-solas-explained",
    "what-is-the-gospel",
    "calvinism-vs-arminianism",
    "protestant-reformation-history-guide",
    "core-protestant-doctrines",
  ],
  "christian-living": [
    "christian-marriage-biblical-principles",
    "christian-family-life-biblical-guide",
    "faith-and-mental-health",
    "growing-faith-in-hard-seasons",
    "teaching-kids-the-bible-at-home",
    "everyday-discipleship-christian-life",
    "biblical-wisdom-for-relationships",
  ],
};

function slugListToArticles(pillar: string, slugs: string[], excludeSlug: string): ProtestantArticle[] {
  return slugs
    .filter((s) => s !== excludeSlug)
    .map((s) => getArticle(pillar, s))
    .filter((a): a is ProtestantArticle => Boolean(a));
}

function mergeArticles(
  target: ProtestantArticle[],
  incoming: ProtestantArticle[],
  limit: number
): ProtestantArticle[] {
  const seen = new Set(target.map((a) => a.slug));
  for (const a of incoming) {
    if (target.length >= limit) break;
    if (seen.has(a.slug)) continue;
    seen.add(a.slug);
    target.push(a);
  }
  return target;
}

function relatedFromPillarTopic(article: ProtestantArticle, limit: number): ProtestantArticle[] {
  const topics = PILLAR_TOPICS[article.pillar as PillarId] ?? [];
  const topic = topics.find((t) => t.articleSlugs.includes(article.slug));
  if (!topic) return [];
  return slugListToArticles(article.pillar, topic.articleSlugs, article.slug).slice(0, limit);
}

function relatedFromPillarHub(article: ProtestantArticle, limit: number): ProtestantArticle[] {
  const hubs = PILLAR_HUB_SLUGS[article.pillar as PillarId] ?? [];
  if (!hubs.length) return [];
  return slugListToArticles(article.pillar, hubs, article.slug).slice(0, limit);
}

export function getRelatedArticles(article: ProtestantArticle, limit = 5): ProtestantArticle[] {
  const key = `${article.pillar}/${article.slug}`;
  let related: ProtestantArticle[] = [];

  const curated = RELATED_SLUGS[key];
  if (curated?.length) {
    related = mergeArticles(related, slugListToArticles(article.pillar, curated, article.slug), limit);
  }

  if (related.length < limit) {
    related = mergeArticles(related, relatedFromPillarTopic(article, limit), limit);
  }

  if (related.length < limit) {
    related = mergeArticles(related, relatedFromPillarHub(article, limit), limit);
  }

  if (related.length < limit) {
    const rest = getArticlesByPillar(article.pillar).filter((a) => a.slug !== article.slug);
    related = mergeArticles(related, rest, limit);
  }

  return related.slice(0, limit);
}
