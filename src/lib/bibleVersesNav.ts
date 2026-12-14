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
    label: "Versículo del día",
    to: SITE_ROUTES.dailyVerse,
    description: "La Escritura de hoy para orar y meditar",
  },
  {
    label: "Versículo bíblico aleatorio",
    to: SITE_ROUTES.randomVerse,
    description: "Descubre un pasaje sorpresa del canon protestante",
  },
  {
    label: "Todas las guías de versículos",
    to: BIBLE_VERSES_HUB_PATH,
    description: "Explora temas, Salmos y artículos de versículos seleccionados",
  },
];

export const BIBLE_VERSES_TOPIC_LINKS: BibleVersesNavLink[] = [
  { label: "Amor", to: linkTo("/biblia/versiculos-biblicos-sobre-el-amor") },
  { label: "Navidad", to: linkTo("/biblia/versiculos-biblicos-de-navidad") },
  { label: "Ánimo", to: linkTo("/biblia/versiculos-biblicos-de-animo") },
  { label: "Paz", to: linkTo("/biblia/versiculos-biblicos-sobre-la-paz") },
  { label: "Fe", to: linkTo("/biblia/versiculos-biblicos-sobre-la-fe") },
  { label: "Amistad", to: linkTo("/biblia/versiculos-biblicos-sobre-la-amistad") },
  { label: "La muerte y el cielo", to: linkTo("/biblia/versiculos-biblicos-sobre-la-muerte-y-el-cielo") },
  { label: "Para niños", to: linkTo("/biblia/versiculos-biblicos-para-ninos") },
  { label: "Miedo", to: linkTo("/biblia/versiculos-biblicos-sobre-el-miedo") },
  { label: "Gratitud", to: linkTo("/biblia/versiculos-biblicos-de-gratitud") },
  { label: "Para mujeres", to: linkTo("/biblia/versiculos-biblicos-para-mujeres") },
  { label: "Versículos cortos", to: linkTo("/biblia/versiculos-biblicos-cortos") },
  { label: "Cumpleaños", to: linkTo("/biblia/versiculos-biblicos-de-cumpleanos") },
  { label: "Bodas", to: linkTo("/biblia/versiculos-biblicos-para-bodas") },
  { label: "Esperanza", to: linkTo("/biblia/versiculos-biblicos-sobre-la-esperanza") },
  { label: "Fortaleza", to: linkTo("/biblia/versiculos-biblicos-sobre-la-fortaleza") },
  { label: "Ansiedad y preocupación", to: linkTo("/biblia/versiculos-biblicos-para-la-ansiedad") },
  { label: "Sanidad", to: linkTo("/biblia/versiculos-biblicos-de-sanidad") },
  { label: "Promesas de Dios", to: linkTo("/biblia/versiculos-biblicos-sobre-las-promesas-de-dios") },
  { label: "Perdón", to: linkTo("/vida-cristiana/versiculos-biblicos-sobre-el-perdon") },
  { label: "Duelo y pérdida", to: linkTo("/vida-cristiana/versiculos-biblicos-para-el-duelo") },
  { label: "Amor y matrimonio", to: linkTo("/vida-cristiana/versiculos-biblicos-sobre-el-matrimonio") },
];

export const BIBLE_VERSES_PSALM_LINKS: BibleVersesNavLink[] = [
  { label: "Salmo 91 — protección", to: linkTo("/biblia/salmo-91-significado") },
  { label: "Salmo 121 — viaje y socorro", to: linkTo("/biblia/salmo-121-significado") },
  { label: "Salmo 23 — guía de estudio", to: linkTo("/estudio-biblico/salmo-23-significado") },
  { label: "Salmo 51 — arrepentimiento", to: linkTo("/biblia/salmo-51-significado") },
  { label: "Salmo 35 — justicia y defensa", to: linkTo("/biblia/salmo-35-significado") },
  { label: "Juan 3:16 — de tal manera amó Dios", to: linkTo("/biblia/juan-3-16-significado") },
  { label: "Jeremías 29:11 — esperanza y futuro", to: linkTo("/biblia/jeremias-29-11-significado") },
  { label: "Isaías 41:10 — no temas", to: linkTo("/biblia/isaias-41-10-significado") },
  { label: "Filipenses 4:6–7 — paz", to: linkTo("/biblia/filipenses-4-6-7-significado") },
  { label: "Juan 10:10 — vida abundante", to: linkTo("/biblia/juan-10-10-significado") },
];

export const BIBLE_VERSES_NAV_GROUPS: BibleVersesNavGroup[] = [
  { title: "Descubre", links: BIBLE_VERSES_FEATURED },
  { title: "Temas", links: BIBLE_VERSES_TOPIC_LINKS },
  { title: "Salmos y guías", links: BIBLE_VERSES_PSALM_LINKS },
];

export const BIBLE_VERSES_FOOTER_LINKS: BibleVersesNavLink[] = [
  { label: "Inicio de Versículos bíblicos", to: BIBLE_VERSES_HUB_PATH },
  { label: "Versículo del día", to: SITE_ROUTES.dailyVerse },
  { label: "Versículo aleatorio", to: SITE_ROUTES.randomVerse },
  ...BIBLE_VERSES_TOPIC_LINKS.slice(0, 6),
  { label: "Salmo 91", to: linkTo("/biblia/salmo-91-significado") },
  { label: "Leer la Santa Biblia", to: SITE_ROUTES.bible },
];

export const BIBLE_VERSES_NAV_LABEL = "Versículos bíblicos";
export const BIBLE_VERSES_NAV_SHORT_LABEL = "Versículos";
