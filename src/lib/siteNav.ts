/**
 * Central site navigation & routes (Guide Catholic–style IA for Faith&Bible).
 * Import from here instead of hardcoding paths in components.
 */

export const SITE_ROUTES = {
  home: "/",
  bible: "/bible",
  about: "/about",
  contact: "/contact",
  dailyVerse: "/daily-verse",
  randomVerse: "/random-bible-verse",
  donate: "/donate",
  quiz: "/quiz",
  terms: "/terms",
  privacy: "/privacy",
  howItWorks: "/#how-it-works",
  testimonials: "/#testimonials",
} as const;

export const MAIN_NAV_LINKS = [
  { label: "Bible", to: SITE_ROUTES.bible },
  { label: "Daily Verse", to: SITE_ROUTES.dailyVerse },
  { label: "About", to: SITE_ROUTES.about },
  { label: "Contact", to: SITE_ROUTES.contact },
] as const;

export const DONATE_NAV_LINK = {
  label: "Donate",
  to: SITE_ROUTES.donate,
  accent: true,
} as const;

export const QUIZ_CTA = {
  label: "Take the Quiz",
  to: SITE_ROUTES.quiz,
  startFresh: true,
} as const;

export type FooterQuizLink = {
  label: string;
  to: string;
  startFresh?: boolean;
  accent?: boolean;
};

export const FOOTER_EXPLORE_LINKS = [
  { label: "Holy Bible", to: SITE_ROUTES.bible },
  { label: "Daily Verse", to: SITE_ROUTES.dailyVerse },
  { label: "Random Bible Verse", to: SITE_ROUTES.randomVerse },
  { label: "Bible Study", to: "/bible-study" },
  { label: "Prayers", to: "/prayers" },
  { label: "Devotionals", to: "/devotionals" },
] as const;

export const FOOTER_QUIZ_LINKS: FooterQuizLink[] = [
  { label: QUIZ_CTA.label, to: QUIZ_CTA.to, startFresh: true },
  { label: "How It Works", to: SITE_ROUTES.howItWorks },
  { label: "Testimonials", to: SITE_ROUTES.testimonials },
  { label: DONATE_NAV_LINK.label, to: DONATE_NAV_LINK.to, accent: true },
];

export const FOOTER_LEGAL_LINKS = [
  { label: "Terms of Use", to: SITE_ROUTES.terms },
  { label: "Privacy Policy", to: SITE_ROUTES.privacy },
  { label: "Contact", to: SITE_ROUTES.contact },
  { label: "About", to: SITE_ROUTES.about },
] as const;

export const FOOTER_TAGLINE =
  "Helping Protestants live their faith more deeply and consciously. Scripture guides, prayers, devotionals, and tools for your spiritual journey.";
