/**
 * Central site navigation & routes (Guide Catholic–style IA for Fe y Biblia).
 * Import from here instead of hardcoding paths in components.
 */

import { PILLARS } from "@/lib/pillars";
import { linkTo } from "@/lib/site";

export const SITE_ROUTES = {
  home: "/",
  blog: linkTo("/blog"),
  bible: linkTo("/biblia"),
  about: linkTo("/acerca-de"),
  editorialTeam: linkTo("/equipo-editorial"),
  contact: linkTo("/contacto"),
  dailyVerse: linkTo("/versiculo-biblico-del-dia"),
  randomVerse: linkTo("/versiculo-aleatorio"),
  bibleVerses: linkTo("/versiculos-biblicos"),
  donate: linkTo("/donar"),
  quiz: linkTo("/test"),
  terms: linkTo("/terminos"),
  privacy: linkTo("/privacidad"),
  howItWorks: "/#how-it-works",
  testimonials: "/#testimonials",
  prayers: linkTo("/oraciones"),
  devotionals: linkTo("/devocionales"),
  bibleStudy: linkTo("/estudio-biblico"),
  protestantism: linkTo("/protestantismo"),
  christianLiving: linkTo("/vida-cristiana"),
} as const;

/** Six content pillars — same order as homepage strategy. */
export const PILLAR_NAV_LINKS = PILLARS.map((pillar) => ({
  label: pillar.navLabel,
  shortLabel: pillar.navShort,
  to: linkTo(pillar.path),
}));

export const MAIN_NAV_LINKS = [...PILLAR_NAV_LINKS] as const;

export const BLOG_NAV_LINK = {
  label: "Blog",
  to: SITE_ROUTES.blog,
} as const;

/** Most-searched verse page (GSC): linked directly in the header. */
export const DAILY_VERSE_NAV_LINK = {
  label: "Versículo del día",
  to: SITE_ROUTES.dailyVerse,
} as const;

export const DONATE_NAV_LINK = {
  label: "Donar",
  to: SITE_ROUTES.donate,
  accent: true,
} as const;

export const QUIZ_CTA = {
  label: "Haz el test",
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
  { label: "Blog", to: SITE_ROUTES.blog },
  ...PILLAR_NAV_LINKS,
] as const;

export const FOOTER_QUIZ_LINKS: FooterQuizLink[] = [
  { label: QUIZ_CTA.label, to: QUIZ_CTA.to, startFresh: true },
  { label: "Cómo funciona", to: SITE_ROUTES.howItWorks },
  { label: "Testimonios", to: SITE_ROUTES.testimonials },
  { label: DONATE_NAV_LINK.label, to: DONATE_NAV_LINK.to, accent: true },
];

export const FOOTER_LEGAL_LINKS = [
  { label: "Términos de uso", to: SITE_ROUTES.terms },
  { label: "Política de privacidad", to: SITE_ROUTES.privacy },
  { label: "Contacto", to: SITE_ROUTES.contact },
  { label: "Acerca de", to: SITE_ROUTES.about },
  { label: "Equipo editorial", to: SITE_ROUTES.editorialTeam },
] as const;

export const FOOTER_TAGLINE =
  "Ayudamos a los protestantes a vivir su fe con más profundidad y conciencia. Guías bíblicas, oraciones, devocionales y herramientas para tu camino espiritual.";
