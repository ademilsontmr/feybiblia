/**
 * Bible Verses IA — inspired by daily verse / random verse hubs (DailyVerses, Verse of the Day).
 */
import { SITE_ROUTES } from "@/lib/siteNav";
import { linkTo } from "@/lib/site";

export const BIBLE_VERSES_HUB_PATH = SITE_ROUTES.bibleVerses;

export type BibleVersesNavLink = {
  label: string;
  to: string;
  description?: string;
};

export type BibleVersesNavGroup = {
  title: string;
  links: BibleVersesNavLink[];
};

/** Top highlight row in mega-menu. */
export const BIBLE_VERSES_FEATURED: BibleVersesNavLink[] = [
  {
    label: "Verse of the Day",
    to: SITE_ROUTES.dailyVerse,
    description: "Today's Scripture for prayer and meditation",
  },
  {
    label: "Random Bible Verse",
    to: SITE_ROUTES.randomVerse,
    description: "Discover a surprise passage from the Protestant canon",
  },
  {
    label: "All Bible Verse Guides",
    to: BIBLE_VERSES_HUB_PATH,
    description: "Browse topics, Psalms, and curated verse articles",
  },
];

export const BIBLE_VERSES_TOPIC_LINKS: BibleVersesNavLink[] = [
  { label: "Love", to: linkTo("/bible/bible-verses-about-love") },
  { label: "Christmas", to: linkTo("/bible/christmas-bible-verses") },
  { label: "Encouragement", to: linkTo("/bible/bible-verses-for-encouragement") },
  { label: "Peace", to: linkTo("/bible/bible-verses-about-peace") },
  { label: "Faith", to: linkTo("/bible/bible-verses-about-faith") },
  { label: "Friendship", to: linkTo("/bible/bible-verses-about-friendship") },
  { label: "Death & heaven", to: linkTo("/bible/bible-verses-about-death-and-heaven") },
  { label: "For kids", to: linkTo("/bible/bible-verses-for-kids") },
  { label: "Fear", to: linkTo("/bible/bible-verses-about-fear") },
  { label: "Thankfulness", to: linkTo("/bible/bible-verses-about-thankfulness") },
  { label: "For women", to: linkTo("/bible/bible-verses-for-women") },
  { label: "Short verses", to: linkTo("/bible/short-bible-verses") },
  { label: "Birthday", to: linkTo("/bible/birthday-bible-verses") },
  { label: "Wedding", to: linkTo("/bible/wedding-bible-verses") },
  { label: "Hope", to: linkTo("/bible/bible-verses-about-hope") },
  { label: "Strength", to: linkTo("/bible/bible-verses-about-strength") },
  { label: "Anxiety & worry", to: linkTo("/bible/bible-verses-about-anxiety-and-worry") },
  { label: "Healing", to: linkTo("/bible/bible-verses-for-healing") },
  { label: "God's promises", to: linkTo("/bible/bible-verses-about-gods-promises") },
  { label: "Forgiveness", to: linkTo("/christian-living/bible-verses-about-forgiveness") },
  { label: "Grief & loss", to: linkTo("/christian-living/bible-verses-for-grief") },
  { label: "Love & marriage", to: linkTo("/christian-living/bible-verses-about-marriage-and-love") },
];

export const BIBLE_VERSES_PSALM_LINKS: BibleVersesNavLink[] = [
  { label: "Psalm 91 — protection", to: linkTo("/bible/psalm-91-meaning") },
  { label: "Psalm 121 — travel & help", to: linkTo("/bible/psalm-121-meaning") },
  { label: "Psalm 23 — study guide", to: linkTo("/bible-study/psalm-23-meaning") },
  { label: "John 3:16 — God so loved", to: linkTo("/bible/john-3-16-meaning") },
  { label: "Jeremiah 29:11 — hope & a future", to: linkTo("/bible/jeremiah-29-11-meaning") },
  { label: "Isaiah 41:10 — fear not", to: linkTo("/bible/isaiah-41-10-meaning") },
  { label: "Philippians 4:6–7 — peace", to: linkTo("/bible/philippians-4-6-7-meaning") },
  { label: "John 10:10 — abundant life", to: linkTo("/bible/john-10-10-meaning") },
];

export const BIBLE_VERSES_NAV_GROUPS: BibleVersesNavGroup[] = [
  { title: "Discover", links: BIBLE_VERSES_FEATURED },
  { title: "Topics", links: BIBLE_VERSES_TOPIC_LINKS },
  { title: "Psalms & guides", links: BIBLE_VERSES_PSALM_LINKS },
];

export const BIBLE_VERSES_FOOTER_LINKS: BibleVersesNavLink[] = [
  { label: "Bible Verses home", to: BIBLE_VERSES_HUB_PATH },
  { label: "Verse of the Day", to: SITE_ROUTES.dailyVerse },
  { label: "Random Verse", to: SITE_ROUTES.randomVerse },
  ...BIBLE_VERSES_TOPIC_LINKS.slice(0, 6),
  { label: "Psalm 91", to: linkTo("/bible/psalm-91-meaning") },
  { label: "Read Holy Bible", to: SITE_ROUTES.bible },
];

export const BIBLE_VERSES_NAV_LABEL = "Bible Verses";
