/**
 * Crawlable site chrome for string-prerendered pages (articles, hubs, chapters, verse tools).
 * The React app replaces #root on load; this markup exists so crawlers that do not run JavaScript
 * (and the first paint) see the same navigation paths a reader has.
 */
import { PILLARS } from "@/lib/pillars";
import { linkTo } from "@/lib/site";
import { escapeHtml } from "./escape";

type Crumb = { name: string; path: string };

const NAV_LINKS: Crumb[] = [
  { name: "Inicio", path: "/" },
  ...PILLARS.map((p) => ({ name: p.navLabel, path: p.path })),
  { name: "Versículos bíblicos", path: "/versiculos-biblicos" },
  { name: "Blog", path: "/blog" },
  { name: "Test de fe", path: "/test" },
];

const FOOTER_LINKS: Crumb[] = [
  { name: "Versículo del día", path: "/versiculo-biblico-del-dia" },
  { name: "Versículo bíblico aleatorio", path: "/versiculo-aleatorio" },
  { name: "Acerca de", path: "/acerca-de" },
  { name: "Equipo editorial", path: "/equipo-editorial" },
  { name: "Contacto", path: "/contacto" },
  { name: "Donar", path: "/donar" },
  { name: "Privacidad", path: "/privacidad" },
  { name: "Términos", path: "/terminos" },
];

function linkList(items: Crumb[]): string {
  return items.map((l) => `<li><a href="${escapeHtml(linkTo(l.path))}">${escapeHtml(l.name)}</a></li>`).join("");
}

export function siteHeaderHtml(): string {
  return `<a class="sr-only" href="#contenido">Saltar al contenido</a><header class="prerender-site-header"><div class="prerender-bar"><a class="prerender-brand" href="/" aria-label="Fe y Biblia, inicio"><span class="prerender-logo" aria-hidden="true"></span>Fe y Biblia</a><nav aria-label="Principal"><ul>${linkList(NAV_LINKS.slice(1))}</ul></nav></div></header>`;
}

export function siteFooterHtml(): string {
  return `<footer class="prerender-site-footer"><nav aria-label="Sitio"><ul>${linkList(FOOTER_LINKS)}</ul></nav><p>Fe y Biblia — Guías bíblicas, versículos y oraciones protestantes. Citas de las Escrituras: Reina-Valera 1909 (dominio público).</p></footer>`;
}

export function breadcrumbsHtml(crumbs: Crumb[]): string {
  const items = crumbs
    .map((c, i) =>
      i === crumbs.length - 1
        ? `<li aria-current="page">${escapeHtml(c.name)}</li>`
        : `<li><a href="${escapeHtml(linkTo(c.path))}">${escapeHtml(c.name)}</a></li>`
    )
    .join("");
  return `<nav aria-label="Ruta de navegación"><ol>${items}</ol></nav>`;
}

export { breadcrumbJsonLd } from "@/lib/structuredData";
