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
  { label: "Hope", to: linkTo("/bible/bible-verses-about-hope") },
  { label: "Strength", to: linkTo("/bible/bible-verses-about-strength") },
  { label: "Anxiety & worry", to: linkTo("/bible/bible-verses-about-anxiety-and-worry") },
  { label: "Healing", to: linkTo("/bible/bible-verses-for-healing") },
  { label: "God's promises", to: linkTo("/bible/bible-verses-about-gods-promises") },
  { label: "Forgiveness", to: linkTo("/bible/bible-verses-about-forgiveness") },
  { label: "Grief & loss", to: linkTo("/bible/bible-verses-for-grief") },
  { label: "Love & marriage", to: linkTo("/christian-living/bible-verses-about-marriage-and-love") },
];

export const BIBLE_VERSES_PSALM_LINKS: BibleVersesNavLink[] = [
  { label: "Psalm 91 — protection", to: linkTo("/bible/psalm-91-meaning") },
  { label: "Psalm 121 — travel & help", to: linkTo("/bible/psalm-121-meaning") },
  { label: "Psalm 23 — study guide", to: linkTo("/bible-study/psalm-23-meaning") },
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
  { label: "Psalm 91", to: "/bible/psalm-91-meaning" },
  { label: "Read Holy Bible", to: SITE_ROUTES.bible },
];

export const BIBLE_VERSES_NAV_LABEL = "Bible Verses";
