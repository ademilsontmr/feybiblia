import { PROTESTANT_ARTICLES } from "@/data/protestantArticles";
import { articlePath } from "@/data/articleTypes";
import { PILLARS } from "@/lib/pillars";
import { linkTo } from "@/lib/site";

export type PhraseLink = {
  phrase: string;
  path: string;
  /** Case-insensitive match (default true) */
  ignoreCase?: boolean;
};

const CURATED: PhraseLink[] = [
  { phrase: "Sola Scriptura", path: "/bible-study/what-is-sola-scriptura" },
  { phrase: "Scripture alone", path: "/bible-study/what-is-sola-scriptura" },
  { phrase: "the Five Solas", path: "/protestantism/five-solas-explained" },
  { phrase: "Five Solas", path: "/protestantism/five-solas-explained" },
  { phrase: "Lord's Prayer", path: "/prayers/lords-prayer-meaning" },
  { phrase: "fruit of the Spirit", path: "/bible-study/fruit-of-the-spirit-study" },
  { phrase: "one-year Bible reading plan", path: "/devotionals/one-year-bible-reading-plan" },
  { phrase: "66 books", path: "/bible/66-books-of-the-bible" },
  { phrase: "Protestant canon", path: "/bible/66-books-of-the-bible" },
  { phrase: "Gospel of John", path: "/bible-study/book-of-john-study-guide" },
  { phrase: "Reformation", path: "/protestantism/protestant-reformation-history-guide" },
  { phrase: "Martin Luther", path: "/protestantism/martin-luther-reformation-timeline" },
  { phrase: "justification by faith", path: "/protestantism/core-protestant-doctrines" },
  { phrase: "daily devotional", path: "/devotionals/daily-bible-verse-habit" },
  { phrase: "daily bible verse", path: "/devotionals/daily-bible-verse-guide", ignoreCase: true },
  { phrase: "verse of the day", path: "/devotionals/bible-verse-of-the-day", ignoreCase: true },
  { phrase: "Verse of the Day", path: "/daily-verse" },
  { phrase: "bible verse of the day", path: "/devotionals/bible-verse-of-the-day", ignoreCase: true },
  { phrase: "random bible verse", path: "/random-bible-verse", ignoreCase: true },
  { phrase: "Bible Verses", path: "/bible-verses" },
  { phrase: "morning prayer", path: "/prayers/morning-prayer-to-start-the-day" },
  { phrase: "Christian marriage", path: "/christian-living/christian-marriage-biblical-principles" },
  { phrase: "mental health", path: "/christian-living/faith-and-mental-health" },
  { phrase: "Holy Bible", path: "/bible" },
  { phrase: "Bible reader", path: "/bible" },
  { phrase: "World English Bible", path: "/bible" },
  { phrase: "Psalm 91", path: "/bible/psalm-91-meaning" },
  { phrase: "Psalm 23", path: "/bible-study/psalm-23-meaning" },
  { phrase: "Philippians 4:13", path: "/bible-study/philippians-4-13-meaning" },
  { phrase: "Armor of God", path: "/bible-study/armor-of-god-ephesians-6" },
  { phrase: "What Is the Gospel?", path: "/protestantism/what-is-the-gospel" },
  { phrase: "what is the gospel", path: "/protestantism/what-is-the-gospel" },
  { phrase: "the gospel", path: "/protestantism/what-is-the-gospel" },
  { phrase: "Protestant vs Catholic: Key Differences Explained", path: "/protestantism/protestant-vs-catholic-key-differences" },
  { phrase: "protestant vs catholic", path: "/protestantism/protestant-vs-catholic-key-differences" },
  { phrase: "Protestant vs Catholic", path: "/protestantism/protestant-vs-catholic-key-differences" },
  { phrase: "difference between Protestant and Catholic", path: "/protestantism/protestant-vs-catholic-key-differences" },
  { phrase: "Counter-Reformation", path: "/protestantism/counter-reformation-council-of-trent" },
  { phrase: "Council of Trent", path: "/protestantism/counter-reformation-council-of-trent" },
  { phrase: "counter reformation", path: "/protestantism/counter-reformation-council-of-trent" },
  { phrase: "indulgences", path: "/protestantism/martin-luther-reformation-timeline" },
  { phrase: "catholicism and protestantism", path: "/protestantism/protestant-vs-catholic-key-differences" },
  { phrase: "types of Protestantism", path: "/protestantism/main-protestant-denominations-explained" },
  { phrase: "sola scriptura", path: "/bible-study/what-is-sola-scriptura", ignoreCase: true },
  { phrase: "Sola Scriptura", path: "/bible-study/what-is-sola-scriptura" },
  { phrase: "Protestant Reformation History", path: "/protestantism/protestant-reformation-history-guide" },
  { phrase: "Protestant reformation history guide", path: "/protestantism/protestant-reformation-history-guide" },
  { phrase: "Reformation timeline", path: "/protestantism/martin-luther-reformation-timeline" },
  { phrase: "Martin Luther and the Reformation Timeline", path: "/protestantism/martin-luther-reformation-timeline" },
  { phrase: "95 Theses", path: "/protestantism/martin-luther-reformation-timeline" },
  { phrase: "Key Reformation Leaders Beyond Martin Luther", path: "/protestantism/key-reformation-leaders-beyond-luther" },
  { phrase: "Reformation leaders", path: "/protestantism/key-reformation-leaders-beyond-luther" },
  { phrase: "What Is Protestantism?", path: "/protestantism/what-is-protestantism" },
  { phrase: "what is Protestantism", path: "/protestantism/what-is-protestantism" },
  { phrase: "who founded protestantism", path: "/protestantism/who-founded-protestantism", ignoreCase: true },
  { phrase: "Calvinism vs Arminianism", path: "/protestantism/calvinism-vs-arminianism", ignoreCase: true },
  { phrase: "Arminianism", path: "/protestantism/calvinism-vs-arminianism" },
  { phrase: "Who Founded Protestantism", path: "/protestantism/who-founded-protestantism" },
  { phrase: "protestantism definition", path: "/protestantism/what-is-protestantism", ignoreCase: true },
  { phrase: "The Five Solas Explained for Today", path: "/protestantism/five-solas-explained" },
  { phrase: "five solas", path: "/protestantism/five-solas-explained" },
  { phrase: "Five Solas", path: "/protestantism/five-solas-explained" },
  { phrase: "Sola Fide", path: "/protestantism/five-solas-explained" },
  { phrase: "Sola Gratia", path: "/protestantism/five-solas-explained" },
  { phrase: "Solus Christus", path: "/protestantism/five-solas-explained" },
  { phrase: "Soli Deo Gloria", path: "/protestantism/five-solas-explained" },
  { phrase: "Core Protestant Doctrines Every Believer Should Know", path: "/protestantism/core-protestant-doctrines" },
  { phrase: "core Protestant doctrines", path: "/protestantism/core-protestant-doctrines" },
  { phrase: "Main Protestant Denominations Explained", path: "/protestantism/main-protestant-denominations-explained" },
  { phrase: "Protestant denominations explained", path: "/protestantism/main-protestant-denominations-explained" },
  { phrase: "types of Protestantism", path: "/protestantism/main-protestant-denominations-explained" },
  { phrase: "Lutheran church", path: "/protestantism/lutheran-church-tradition-explained", ignoreCase: true },
  { phrase: "Baptist church", path: "/protestantism/baptist-church-tradition-explained", ignoreCase: true },
  { phrase: "Pentecostal church", path: "/protestantism/pentecostal-church-tradition-explained", ignoreCase: true },
  { phrase: "Seventh-day Adventist", path: "/protestantism/seventh-day-adventist-tradition", ignoreCase: true },
  { phrase: "Holiness movement", path: "/protestantism/holiness-movement-nazarene-wesleyan", ignoreCase: true },
  { phrase: "Historically Black Protestant", path: "/protestantism/historically-black-protestant-tradition", ignoreCase: true },
  { phrase: "nondenominational church", path: "/protestantism/independent-nondenominational-churches", ignoreCase: true },
  { phrase: "Pietism", path: "/protestantism/pietist-tradition-evangelical-protestantism", ignoreCase: true },
  { phrase: "Baptist vs Methodist vs Lutheran", path: "/protestantism/baptist-methodist-lutheran-differences" },
  { phrase: "baptist vs methodist", path: "/protestantism/baptist-methodist-lutheran-differences" },
  { phrase: "lutheran vs baptist", path: "/protestantism/baptist-methodist-lutheran-differences" },
  { phrase: "justification by grace alone through faith alone", path: "/protestantism/what-is-the-gospel" },
  { phrase: "Joint Declaration", path: "/protestantism/five-solas-explained" },
  { phrase: "1 Corinthians 13", path: "/christian-living/bible-verses-about-marriage-and-love" },
  { phrase: "66 books of the Bible", path: "/bible/66-books-of-the-bible" },
  { phrase: "how to read the Bible", path: "/bible/how-to-read-the-bible-for-beginners" },
  { phrase: "How to Read the Bible for Beginners", path: "/bible/how-to-read-the-bible-for-beginners" },
  { phrase: "Bible verses for healing", path: "/bible/bible-verses-for-healing" },
  { phrase: "Bible verses about anxiety", path: "/bible/bible-verses-about-anxiety-and-worry" },
  { phrase: "Bible verses about hope", path: "/bible/bible-verses-about-hope" },
  { phrase: "Bible verses about love", path: "/bible/bible-verses-about-love" },
  { phrase: "John 3:16", path: "/bible/bible-verses-about-love" },
  { phrase: "God's promises", path: "/bible/bible-verses-about-gods-promises" },
  { phrase: "Psalm 121", path: "/bible/psalm-121-meaning" },
  { phrase: "Psalm 91 meaning", path: "/bible/psalm-91-meaning" },
  { phrase: "prayer for anxiety", path: "/prayers/prayer-for-anxiety-and-peace" },
  { phrase: "Prayer for Anxiety", path: "/prayers/prayer-for-anxiety-and-peace" },
  { phrase: "morning prayer", path: "/prayers/morning-prayer-to-start-the-day" },
  { phrase: "prayer for healing", path: "/prayers/prayer-for-healing-and-strength" },
  { phrase: "prayer for family", path: "/prayers/prayer-for-family-unity" },
  { phrase: "Lord's Prayer", path: "/prayers/lords-prayer-meaning" },
  { phrase: "one-year Bible reading plan", path: "/devotionals/one-year-bible-reading-plan" },
  { phrase: "90-day New Testament", path: "/devotionals/90-day-new-testament-devotional" },
  { phrase: "Bible reading plan", path: "/devotionals/one-year-bible-reading-plan" },
  { phrase: "daily devotional", path: "/devotionals/daily-bible-verse-habit" },
  { phrase: "how to study the Bible", path: "/bible-study/how-to-study-bible-by-book" },
  { phrase: "book of John", path: "/bible-study/book-of-john-study-guide" },
  { phrase: "Book of John", path: "/bible-study/book-of-john-study-guide" },
  { phrase: "Philippians 4:13", path: "/bible-study/philippians-4-13-meaning" },
  { phrase: "Armor of God", path: "/bible-study/armor-of-god-ephesians-6" },
  { phrase: "Ephesians 6", path: "/bible-study/armor-of-god-ephesians-6" },
  { phrase: "topical Bible study", path: "/bible-study/topical-bible-study-themes" },
  { phrase: "Christian marriage", path: "/christian-living/christian-marriage-biblical-principles" },
  { phrase: "faith and mental health", path: "/christian-living/faith-and-mental-health" },
  { phrase: "teaching kids the Bible", path: "/christian-living/teaching-kids-the-bible-at-home" },
  { phrase: "biblical marriage", path: "/christian-living/christian-marriage-biblical-principles" },
  { phrase: "Bible Study", path: "/bible-study" },
  { phrase: "Christian Prayers", path: "/prayers" },
  { phrase: "Daily Devotionals", path: "/devotionals" },
  { phrase: "Christian Living", path: "/christian-living" },
];

function articleTitleLinks(): PhraseLink[] {
  return PROTESTANT_ARTICLES.filter((a) => a.title.length >= 12 && a.title.length <= 72).map((a) => ({
    phrase: a.title,
    path: articlePath(a),
  }));
}

function pillarLinks(): PhraseLink[] {
  return PILLARS.flatMap((p) => [
    { phrase: p.navLabel, path: linkTo(p.path) },
    { phrase: p.h1, path: linkTo(p.path) },
  ]);
}

/** Sorted longest phrase first to avoid partial overlaps. */
export function getArticlePhraseLinks(): PhraseLink[] {
  const merged = [...CURATED, ...articleTitleLinks(), ...pillarLinks()];
  const seen = new Set<string>();
  const unique: PhraseLink[] = [];
  for (const entry of merged.sort((a, b) => b.phrase.length - a.phrase.length)) {
    const key = `${entry.phrase.toLowerCase()}|${entry.path}`;
    if (seen.has(key)) continue;
    seen.add(key);
    unique.push({ ...entry, path: linkTo(entry.path) });
  }
  return unique;
}
